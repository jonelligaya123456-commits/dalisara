import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase10d-wave1-shore-final/performance");
const reference = {
  initialTransferBytes: 295_380,
  clientJsTransferBytes: 144_664,
  largestInitialImageTransferBytes: 84_244,
  lcpMilliseconds: 32,
  cls: 0,
  totalBlockingTimeMilliseconds: 0,
};
const budgets = {
  discoveryInitialTransferBytes: 1_572_864,
  discoveryClientJsTransferBytes: 153_600,
  lcpImageTransferBytes: 358_400,
  fontTransferBytes: 163_840,
  thirdPartyClientJsBytes: 0,
  lcpMilliseconds: 2_500,
  cls: 0.1,
  totalBlockingTimeMilliseconds: 200,
};

function observeMetrics() {
  window.__shoreFinalMetrics = { cls: 0, lcp: null, longTasks: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__shoreFinalMetrics.cls += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    const entry = list.getEntries().at(-1);
    if (entry) window.__shoreFinalMetrics.lcp = { milliseconds: entry.startTime, url: entry.url || null, size: entry.size };
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    window.__shoreFinalMetrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
  }).observe({ type: "longtask", buffered: true });
}

function median(values) {
  const ordered = [...values].sort((left, right) => left - right);
  return ordered[Math.floor(ordered.length / 2)];
}

const browser = await chromium.launch();
const runs = [];
try {
  for (let run = 1; run <= 5; run += 1) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    const client = await context.newCDPSession(page);
    await client.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.addInitScript(observeMetrics);
    await page.goto(`${baseURL}/stays/shore-pavilion`, { waitUntil: "load" });
    await page.waitForTimeout(1_500);
    runs.push(await page.evaluate((runNumber) => {
      const navigation = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource");
      const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
      const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
      const js = initial.filter((entry) => /\.js(?:\?|$)/.test(entry.name));
      const fonts = initial.filter((entry) => /\.woff2(?:\?|$)/.test(entry.name));
      const images = initial.filter((entry) => entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
      const thirdPartyJs = js.filter((entry) => new URL(entry.name).origin !== location.origin);
      const metrics = window.__shoreFinalMetrics;
      const openingImage = document.querySelector("[data-shore-opening] [data-media-id='DAL-P3-010'] img");
      return {
        run: runNumber,
        initialTransferBytes: (navigation.transferSize ?? 0) + sum(initial),
        clientJsTransferBytes: sum(js),
        fontTransferBytes: sum(fonts),
        largestInitialImageTransferBytes: Math.max(0, ...images.map((entry) => entry.transferSize)),
        initialImages: images.map((entry) => ({
          url: entry.name,
          initiatorType: entry.initiatorType,
          transferSize: entry.transferSize,
        })),
        thirdPartyClientJsBytes: sum(thirdPartyJs),
        lcp: metrics.lcp,
        cls: Number(metrics.cls.toFixed(4)),
        totalBlockingTimeMilliseconds: Math.round(metrics.longTasks.reduce((total, duration) => total + Math.max(0, duration - 50), 0)),
        origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))],
        openingImage: openingImage ? {
          currentSrc: openingImage.currentSrc,
          fetchPriority: openingImage.fetchPriority,
          loading: openingImage.loading,
        } : null,
        imagePreloads: Array.from(document.querySelectorAll("link[rel='preload'][as='image']")).map((link) => link.getAttribute("imagesrcset") ?? link.getAttribute("href")),
      };
    }, run));
    await context.close();
  }
} finally {
  await browser.close();
}

const summary = {
  initialTransferBytes: median(runs.map((run) => run.initialTransferBytes)),
  clientJsTransferBytes: median(runs.map((run) => run.clientJsTransferBytes)),
  largestInitialImageTransferBytes: median(runs.map((run) => run.largestInitialImageTransferBytes)),
  fontTransferBytes: median(runs.map((run) => run.fontTransferBytes)),
  thirdPartyClientJsBytes: median(runs.map((run) => run.thirdPartyClientJsBytes)),
  lcpMilliseconds: median(runs.map((run) => run.lcp?.milliseconds ?? Number.POSITIVE_INFINITY)),
  cls: median(runs.map((run) => run.cls)),
  totalBlockingTimeMilliseconds: median(runs.map((run) => run.totalBlockingTimeMilliseconds)),
};
const delta = Object.fromEntries(Object.keys(reference).map((key) => [key, summary[key] - reference[key]]));
const pass = {
  initialTransfer: summary.initialTransferBytes <= budgets.discoveryInitialTransferBytes,
  clientJs: summary.clientJsTransferBytes <= budgets.discoveryClientJsTransferBytes,
  lcpImage: summary.largestInitialImageTransferBytes <= budgets.lcpImageTransferBytes,
  fonts: summary.fontTransferBytes <= budgets.fontTransferBytes,
  thirdPartyJs: summary.thirdPartyClientJsBytes === budgets.thirdPartyClientJsBytes,
  lcp: summary.lcpMilliseconds <= budgets.lcpMilliseconds,
  cls: summary.cls <= budgets.cls,
  tbt: summary.totalBlockingTimeMilliseconds <= budgets.totalBlockingTimeMilliseconds,
};
const report = {
  measuredAt: new Date().toISOString(),
  productionBuildContext: "pnpm build followed by pnpm start --port 3100; local optimized Next.js production server",
  methodology: "Five fresh Chromium contexts; 390x844; reduced motion; cache disabled; load-event initial-resource cutoff; Resource Timing wire transfer plus buffered LCP, layout-shift, and long-task observers. Medians reported. Local synthetic evidence only, not field data.",
  imageLoadingChange: "DAL-P3-010 arrival-threshold is now the single prioritized first-viewport Shore image; the below-fold DAL-P3-001 approach crop is low-priority/lazy but Chromium fetched its 30,032 B mobile candidate inside the native lazy-load margin during the measured initial window.",
  reference,
  budgets,
  runs,
  summary,
  delta,
  pass,
  allPass: Object.values(pass).every(Boolean),
  fieldData: "UNAVAILABLE — no correction-pass public deployment or real-user field dataset",
};

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "shore-budget.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
