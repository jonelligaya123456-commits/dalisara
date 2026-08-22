import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const states = [
  { name: "search", route: "/stays" },
  { name: "results", route: `/stays?${canonicalQuery}` },
  { name: "configure", route: `/plan-your-stay?${canonicalQuery}`, draft: true },
];
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "wide", width: 1440, height: 900 },
];
const draft = {
  version: 2,
  search: { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 },
  selectedAccommodation: "shore-pavilion",
  selectedRatePlan: "flexible",
  selectedTransfer: "none",
  step: "configure",
};

const browser = await chromium.launch();
const results = [];

try {
  for (const viewport of viewports) {
    for (const state of states) {
      const context = await browser.newContext({ viewport });
      const page = await context.newPage();
      const client = await context.newCDPSession(page);
      await client.send("Network.setCacheDisabled", { cacheDisabled: true });
      if (state.draft) {
        await page.addInitScript(({ key, value }) => sessionStorage.setItem(key, value), {
          key: "dalisara.booking-draft",
          value: JSON.stringify(draft),
        });
      }
      await page.addInitScript(() => {
        window.__phase5Metrics = { cls: 0, lcp: null, longTasks: [] };
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__phase5Metrics.cls += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => {
          const entry = list.getEntries().at(-1);
          if (entry) window.__phase5Metrics.lcp = {
            milliseconds: entry.startTime,
            url: entry.url || null,
            element: entry.element ? `${entry.element.tagName.toLowerCase()}${entry.element.id ? `#${entry.element.id}` : ""}` : null,
            text: entry.element?.textContent?.trim().slice(0, 120) || null,
          };
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          window.__phase5Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
        }).observe({ type: "longtask", buffered: true });
      });

      await page.goto(`${baseURL}${state.route}`, { waitUntil: "load" });
      await page.waitForTimeout(1200);
      results.push(await page.evaluate(({ stateName, viewportName }) => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const resources = performance.getEntriesByType("resource");
        const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
        const background = resources.filter((entry) => entry.startTime > navigation.loadEventEnd);
        const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
        const matching = (kind) => initial.filter((entry) => kind === "font"
          ? /\.woff2(?:\?|$)/.test(entry.name)
          : kind === "css"
            ? /\.css(?:\?|$)/.test(entry.name)
            : kind === "js"
              ? /\.js(?:\?|$)/.test(entry.name)
              : entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
        const observed = window.__phase5Metrics;
        const origin = location.origin;
        const clientJs = matching("js");
        const thirdPartyJs = clientJs.filter((entry) => new URL(entry.name).origin !== origin);
        const lcpResource = observed.lcp?.url ? resources.find((entry) => entry.name === observed.lcp.url) : null;
        return {
          state: stateName,
          surface: stateName === "configure" ? "Plan / transaction" : "Stays / search",
          viewport: viewportName,
          initialTransferBytes: (navigation.transferSize ?? 0) + sum(initial),
          observedTransferBytes: (navigation.transferSize ?? 0) + sum(resources),
          automaticBackgroundTransferBytes: sum(background),
          initialRequestCount: 1 + initial.length,
          observedRequestCount: 1 + resources.length,
          clientJsTransferBytes: sum(clientJs),
          cssTransferBytes: sum(matching("css")),
          fontTransferBytes: sum(matching("font")),
          initialImageTransferBytes: sum(matching("image")),
          lcpElement: observed.lcp?.element ?? null,
          lcpText: observed.lcp?.text ?? null,
          lcpResource: observed.lcp?.url ?? null,
          lcpImageTransferBytes: lcpResource?.transferSize ?? 0,
          lcpImageBudgetApplicable: Boolean(observed.lcp?.url),
          thirdPartyJsTransferBytes: sum(thirdPartyJs),
          lcpMilliseconds: Math.round(observed.lcp?.milliseconds ?? 0),
          cls: Number(observed.cls.toFixed(4)),
          totalBlockingTimeMilliseconds: Math.round(observed.longTasks.reduce((total, duration) => total + Math.max(0, duration - 50), 0)),
          origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))],
        };
      }, { stateName: state.name, viewportName: viewport.name }));
      await context.close();
    }
  }
} finally {
  await browser.close();
}

const report = {
  conditions: "Local production server, Chromium, cache disabled, no throttling, 1.2 s observation window",
  budgets: {
    initialTransferBytes: 1048576,
    clientJsTransferBytes: 225280,
    lcpImageTransferBytes: 256000,
    fontTransferBytes: 163840,
    thirdPartyJsTransferBytes: 0,
    lcpMilliseconds: 2500,
    cls: 0.1,
    totalBlockingTimeMilliseconds: 200,
  },
  results,
};
const outputDirectory = resolve("artifacts/phase5-owner-review/performance");
await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "transfer-and-runtime.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
