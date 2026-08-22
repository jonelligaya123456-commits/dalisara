import { chromium } from "@playwright/test";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const routes = ["/", "/stays", "/dining", "/wellness", "/experiences", "/destination", "/about", "/plan-your-stay"];
const browser = await chromium.launch();
const results = [];

for (const route of routes) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);
  await client.send("Network.setCacheDisabled", { cacheDisabled: true });
  await page.addInitScript(() => {
    window.__dalisaraMetrics = { cls: 0, lcp: 0, lcpElement: "", lcpResource: "", lcpMediaId: "", longTasks: [] };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__dalisaraMetrics.cls += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      const entry = list.getEntries().at(-1);
      if (entry) {
        window.__dalisaraMetrics.lcp = entry.startTime;
        window.__dalisaraMetrics.lcpElement = entry.element?.tagName?.toLowerCase() ?? "";
        window.__dalisaraMetrics.lcpResource = entry.url || entry.element?.currentSrc || entry.element?.src || "";
        window.__dalisaraMetrics.lcpMediaId = entry.element?.closest?.("figure[data-media-id]")?.dataset.mediaId ?? "";
      }
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      window.__dalisaraMetrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
    }).observe({ type: "longtask", buffered: true });
  });

  await page.goto(`${baseURL}${route}`, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  const metrics = await page.evaluate(() => {
    const navigation = performance.getEntriesByType("navigation")[0];
    const resources = performance.getEntriesByType("resource");
    const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
    const background = resources.filter((entry) => entry.startTime > navigation.loadEventEnd);
    const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
    const byKind = (entries, kind) => entries.filter((entry) => {
      if (kind === "font") return /\.woff2(?:\?|$)/.test(entry.name);
      if (kind === "css") return /\.css(?:\?|$)/.test(entry.name);
      if (kind === "js") return /\.js(?:\?|$)/.test(entry.name);
      if (kind === "image") return entry.initiatorType === "img" || entry.name.includes("/_next/image?");
      return false;
    });
    const allOrigins = [...new Set(resources.map((entry) => new URL(entry.name).origin))];
    const navigationTransfer = navigation.transferSize ?? 0;
    const totalInitial = navigationTransfer + sum(initial);
    const imageResources = byKind(initial, "image").map((entry) => ({
      path: new URL(entry.name).pathname,
      transferBytes: entry.transferSize,
    }));
    const observed = window.__dalisaraMetrics;
    return {
      initialTransferBytes: totalInitial,
      automaticBackgroundBytes: sum(background),
      requestCount: 1 + resources.length,
      jsTransferBytes: sum(byKind(initial, "js")),
      cssTransferBytes: sum(byKind(initial, "css")),
      fontTransferBytes: sum(byKind(initial, "font")),
      imageTransferBytes: sum(byKind(initial, "image")),
      largestImageTransferBytes: Math.max(0, ...imageResources.map((entry) => entry.transferBytes)),
      lcpMilliseconds: Math.round(observed.lcp),
      lcpElement: observed.lcpElement,
      lcpResource: observed.lcpResource ? new URL(observed.lcpResource, location.href).pathname : "text",
      lcpMediaId: observed.lcpMediaId,
      cls: Number(observed.cls.toFixed(4)),
      totalBlockingTimeMilliseconds: Math.round(observed.longTasks.reduce((total, duration) => total + Math.max(0, duration - 50), 0)),
      origins: allOrigins,
    };
  });
  results.push({ route, ...metrics });
  await context.close();
}

await browser.close();
console.log(JSON.stringify({ conditions: "Local production server, Chromium, 1440x900, cache disabled, no throttling", results }, null, 2));
