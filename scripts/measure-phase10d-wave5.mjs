import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const mode = process.env.DALISARA_WAVE5_MODE === "final" ? "final" : "baseline";
const outputDirectory = resolve(mode === "final" ? "artifacts/phase10d-wave5-owner-review/performance" : "artifacts/phase10d-wave5-baseline/performance");
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const search = { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 };
const sessionKey = "dalisara.booking-draft";

const states = [
  { name: "availability", route: "/stays" },
  { name: "selection", route: `/stays?${canonicalQuery}` },
  { name: "configuration", route: `/plan-your-stay?${canonicalQuery}`, step: "configure" },
  { name: "guest-details", route: `/plan-your-stay?${canonicalQuery}`, step: "guest-details" },
  { name: "review", route: `/plan-your-stay?${canonicalQuery}`, step: "guest-details", advance: "review" },
  { name: "confirmation", route: `/plan-your-stay?${canonicalQuery}`, step: "guest-details", advance: "confirmation" },
];

const budgets = {
  initialTransferBytes: 1_048_576,
  clientJsTransferBytes: 225_280,
  largestImageTransferBytes: 256_000,
  fontTransferBytes: 163_840,
  thirdPartyJsTransferBytes: 0,
  lcpMilliseconds: 2_500,
  cls: 0.1,
  totalBlockingTimeMilliseconds: 200,
};

function draft(step) {
  return JSON.stringify({
    version: 2,
    search,
    selectedAccommodation: "shore-pavilion",
    selectedRatePlan: "flexible",
    selectedTransfer: "none",
    step,
  });
}

const browser = await chromium.launch();
const results = [];

try {
  for (const state of states) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const client = await context.newCDPSession(page);
    await client.send("Network.setCacheDisabled", { cacheDisabled: true });

    if (state.step) {
      await page.addInitScript(({ key, value }) => sessionStorage.setItem(key, value), {
        key: sessionKey,
        value: draft(state.step),
      });
    }

    await page.addInitScript(() => {
      window.__wave5Metrics = { cls: 0, lcp: null, longTasks: [] };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__wave5Metrics.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        const entry = list.getEntries().at(-1);
        if (!entry) return;
        window.__wave5Metrics.lcp = {
          milliseconds: entry.startTime,
          url: entry.url || null,
          element: entry.element ? `${entry.element.tagName.toLowerCase()}${entry.element.id ? `#${entry.element.id}` : ""}` : null,
          text: entry.element?.textContent?.trim().slice(0, 140) || null,
        };
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        window.__wave5Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
      }).observe({ type: "longtask", buffered: true });
    });

    await page.goto(`${baseURL}${state.route}`, { waitUntil: "networkidle" });
    if (state.advance) {
      await page.getByLabel("Lead guest full name Required").fill("Synthetic Wave Five Guest");
      await page.getByLabel("Email Required").fill("wave5.synthetic@example.invalid");
      await page.getByRole("button", { name: "Review this stay" }).click();
      await page.getByRole("heading", { name: "One clear view before simulation." }).waitFor();
      if (state.advance === "confirmation") {
        await page.getByRole("button", { name: "Complete simulated booking" }).click();
        await page.getByRole("heading", { name: "The stay has been shaped—not reserved." }).waitFor();
      }
    }
    await page.waitForTimeout(1_200);

    results.push(await page.evaluate(({ stateName, budgets }) => {
      const navigation = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource");
      const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
      const sum = (entries) => entries.reduce((total, entry) => total + (entry.transferSize ?? 0), 0);
      const initialMatching = (kind) => initial.filter((entry) => kind === "font"
        ? /\.woff2(?:\?|$)/.test(entry.name)
        : kind === "css"
          ? /\.css(?:\?|$)/.test(entry.name)
          : kind === "js"
            ? /\.js(?:\?|$)/.test(entry.name)
            : entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
      const allImages = resources.filter((entry) => entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
      const clientJs = initialMatching("js");
      const thirdPartyJs = clientJs.filter((entry) => new URL(entry.name).origin !== location.origin);
      const observed = window.__wave5Metrics;
      const values = {
        initialTransferBytes: (navigation.transferSize ?? 0) + sum(initial),
        clientJsTransferBytes: sum(clientJs),
        largestImageTransferBytes: Math.max(0, ...allImages.map((entry) => entry.transferSize ?? 0)),
        totalImageTransferBytes: sum(allImages),
        fontTransferBytes: sum(initialMatching("font")),
        thirdPartyJsTransferBytes: sum(thirdPartyJs),
        lcpMilliseconds: Math.round(observed.lcp?.milliseconds ?? 0),
        cls: Number(observed.cls.toFixed(4)),
        totalBlockingTimeMilliseconds: Math.round(observed.longTasks.reduce((total, duration) => total + Math.max(0, duration - 50), 0)),
      };
      return {
        state: stateName,
        route: location.pathname,
        ...values,
        imageRequestCount: allImages.length,
        initialRequestCount: initial.length + 1,
        lcpElement: observed.lcp?.element ?? null,
        lcpText: observed.lcp?.text ?? null,
        lcpResource: observed.lcp?.url ?? null,
        origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))],
        budgetVerdict: Object.entries(budgets).every(([key, ceiling]) => values[key] <= ceiling) ? "PASS" : "FAIL",
      };
    }, { stateName: state.name, budgets }));

    await context.close();
  }
} finally {
  await browser.close();
}

const report = {
  mode,
  methodology: "Local production build; Chromium 1440x900; HTTP cache disabled; no throttling; 1.2 second post-state observation. Results are synthetic diagnostics, not field data.",
  budgets,
  results,
  allBudgetsPass: results.every((result) => result.budgetVerdict === "PASS"),
};

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, `${mode}-transaction-performance.json`), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
