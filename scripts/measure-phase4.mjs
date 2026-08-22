import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const routes = ["/", "/stays", "/stays/shore-pavilion", "/destination", "/plan-your-stay"];
const viewports = [{ name: "mobile", width: 390, height: 844 }, { name: "wide", width: 1440, height: 900 }];
const browser = await chromium.launch();
const results = [];

for (const viewport of viewports) {
  for (const route of routes) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const client = await context.newCDPSession(page);
    await client.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.addInitScript(() => {
      window.__phase4Metrics = { cls: 0, lcp: 0, lcpElement: "", lcpResource: "", longTasks: [] };
      new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__phase4Metrics.cls += entry.value; }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => { const entry = list.getEntries().at(-1); if (entry) { window.__phase4Metrics.lcp = entry.startTime; window.__phase4Metrics.lcpElement = entry.element?.tagName?.toLowerCase() ?? ""; window.__phase4Metrics.lcpResource = entry.url || entry.element?.currentSrc || entry.element?.src || ""; } }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => { window.__phase4Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration)); }).observe({ type: "longtask", buffered: true });
    });
    await page.goto(`${baseURL}${route}`, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    results.push(await page.evaluate(({ route, viewportName }) => {
      const navigation = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource");
      const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
      const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
      const matching = (kind) => initial.filter((entry) => kind === "font" ? /\.woff2(?:\?|$)/.test(entry.name) : kind === "css" ? /\.css(?:\?|$)/.test(entry.name) : kind === "js" ? /\.js(?:\?|$)/.test(entry.name) : entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
      const observed = window.__phase4Metrics;
      return { route, viewport: viewportName, initialTransferBytes: (navigation.transferSize ?? 0) + sum(initial), requestCount: 1 + resources.length, jsTransferBytes: sum(matching("js")), cssTransferBytes: sum(matching("css")), fontTransferBytes: sum(matching("font")), imageTransferBytes: sum(matching("image")), lcpMilliseconds: Math.round(observed.lcp), lcpElement: observed.lcpElement, lcpResource: observed.lcpResource ? new URL(observed.lcpResource, location.href).pathname : "text", cls: Number(observed.cls.toFixed(4)), totalBlockingTimeMilliseconds: Math.round(observed.longTasks.reduce((total, duration) => total + Math.max(0, duration - 50), 0)), origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))] };
    }, { route, viewportName: viewport.name }));
    await context.close();
  }
}

await browser.close();
const report = { conditions: "Local production server, Chromium, cache disabled, no throttling, 1.2 s observation window", results };
const outputDirectory = resolve("artifacts/phase4-owner-review/performance");
await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "transfer-and-runtime.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
