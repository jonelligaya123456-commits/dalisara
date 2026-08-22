import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const label = process.env.DALISARA_MEASUREMENT_LABEL ?? "after";
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const routes = [
  { name: "Home", route: "/" },
  { name: "Stays", route: "/stays" },
  { name: "Shore Pavilion", route: "/stays/shore-pavilion" },
  { name: "Plan / Configure", route: `/plan-your-stay?${canonicalQuery}`, draft: true },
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
    for (const route of routes) {
      const context = await browser.newContext({ viewport });
      const page = await context.newPage();
      const client = await context.newCDPSession(page);
      await client.send("Network.setCacheDisabled", { cacheDisabled: true });
      if (route.draft) {
        await page.addInitScript(({ key, value }) => sessionStorage.setItem(key, value), {
          key: "dalisara.booking-draft",
          value: JSON.stringify(draft),
        });
      }
      await page.addInitScript(() => {
        window.__phase6Metrics = { cls: 0, lcp: null, longTasks: [] };
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.__phase6Metrics.cls += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => {
          const entry = list.getEntries().at(-1);
          if (entry) {
            window.__phase6Metrics.lcp = {
              milliseconds: entry.startTime,
              url: entry.url || null,
              element: entry.element
                ? `${entry.element.tagName.toLowerCase()}${entry.element.id ? `#${entry.element.id}` : ""}`
                : null,
              text: entry.element?.textContent?.trim().slice(0, 120) || null,
            };
          }
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          window.__phase6Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
        }).observe({ type: "longtask", buffered: true });
      });

      await page.goto(`${baseURL}${route.route}`, { waitUntil: "load" });
      await page.waitForTimeout(1200);
      results.push(await page.evaluate(({ routeName, viewportName }) => {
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
        const observed = window.__phase6Metrics;
        const clientJs = matching("js");
        const thirdPartyJs = clientJs.filter((entry) => new URL(entry.name).origin !== location.origin);
        return {
          route: routeName,
          viewport: viewportName,
          initialTransferBytes: (navigation.transferSize ?? 0) + sum(initial),
          observedTransferBytes: (navigation.transferSize ?? 0) + sum(resources),
          automaticBackgroundTransferBytes: sum(background),
          clientJsTransferBytes: sum(clientJs),
          cssTransferBytes: sum(matching("css")),
          fontTransferBytes: sum(matching("font")),
          initialImageTransferBytes: sum(matching("image")),
          thirdPartyJsTransferBytes: sum(thirdPartyJs),
          lcpMilliseconds: Math.round(observed.lcp?.milliseconds ?? 0),
          lcpElement: observed.lcp?.element ?? null,
          lcpText: observed.lcp?.text ?? null,
          cls: Number(observed.cls.toFixed(4)),
          totalBlockingTimeMilliseconds: Math.round(observed.longTasks.reduce(
            (total, duration) => total + Math.max(0, duration - 50),
            0,
          )),
          origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))],
        };
      }, { routeName: route.name, viewportName: viewport.name }));
      await context.close();
    }
  }
} finally {
  await browser.close();
}

const report = {
  label,
  conditions: "Local production server, Chromium, fresh context per route, cache disabled, no throttling, 1.2 s observation window",
  runCount: 1,
  viewports,
  budgets: {
    discoveryInitialTransferBytes: 1572864,
    transactionInitialTransferBytes: 1048576,
    discoveryClientJsTransferBytes: 153600,
    transactionClientJsTransferBytes: 225280,
    fontTransferBytes: 163840,
    thirdPartyJsTransferBytes: 0,
    lcpMilliseconds: 2500,
    cls: 0.1,
  },
  results,
};
const outputDirectory = resolve("artifacts/phase6-owner-review/performance");
await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, `${label}-transfer-and-runtime.json`), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
