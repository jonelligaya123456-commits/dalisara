import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase10d-wave1-owner-review/performance");
const routes = [
  { name: "Home", route: "/" },
  { name: "Stays", route: "/stays" },
  { name: "Experiences", route: "/experiences" },
  { name: "Shore Pavilion", route: "/stays/shore-pavilion" },
];
const budgets = {
  discoveryInitialTransferBytes: 1572864,
  discoveryClientJsTransferBytes: 153600,
  lcpImageTransferBytes: 358400,
  fontTransferBytes: 163840,
  thirdPartyClientJsBytes: 0,
  lcpMilliseconds: 2500,
  cls: 0.1,
  totalBlockingTimeMilliseconds: 200,
};

function observeMetrics() {
  window.__wave1Metrics = { cls: 0, lcp: null, longTasks: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__wave1Metrics.cls += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    const entry = list.getEntries().at(-1);
    if (entry) window.__wave1Metrics.lcp = { milliseconds: entry.startTime, url: entry.url || null, size: entry.size };
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => window.__wave1Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration))).observe({ type: "longtask", buffered: true });
}

const browser = await chromium.launch();
const results = [];
let engineB = null;
try {
  for (const route of routes) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    const client = await context.newCDPSession(page);
    await client.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.addInitScript(observeMetrics);
    await page.goto(`${baseURL}${route.route}`, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    results.push(await page.evaluate(({ name }) => {
      const navigation = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource");
      const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
      const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
      const js = initial.filter((entry) => /\.js(?:\?|$)/.test(entry.name));
      const fonts = initial.filter((entry) => /\.woff2(?:\?|$)/.test(entry.name));
      const images = initial.filter((entry) => entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
      const thirdPartyJs = js.filter((entry) => new URL(entry.name).origin !== location.origin);
      const metrics = window.__wave1Metrics;
      const initialTransferBytes = (navigation.transferSize ?? 0) + sum(initial);
      const clientJsTransferBytes = sum(js);
      const fontTransferBytes = sum(fonts);
      const largestInitialImageTransferBytes = Math.max(0, ...images.map((entry) => entry.transferSize));
      const totalBlockingTimeMilliseconds = Math.round(metrics.longTasks.reduce((total, duration) => total + Math.max(0, duration - 50), 0));
      return {
        route: name,
        initialTransferBytes,
        clientJsTransferBytes,
        fontTransferBytes,
        largestInitialImageTransferBytes,
        thirdPartyClientJsBytes: sum(thirdPartyJs),
        lcp: metrics.lcp,
        cls: Number(metrics.cls.toFixed(4)),
        totalBlockingTimeMilliseconds,
        origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))],
      };
    }, { name: route.name }));
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    const page = await context.newPage();
    const client = await context.newCDPSession(page);
    await client.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.goto(`${baseURL}/`, { waitUntil: "load" });
    await page.waitForFunction(() => document.querySelector("[data-enhanced]")?.getAttribute("data-enhanced") === "true");
    const cutoff = await page.evaluate(() => performance.now());
    const run = page.locator("[data-enhanced][data-renderer-state]");
    await run.evaluate((element) => window.scrollTo(0, window.scrollY + element.getBoundingClientRect().top + window.innerHeight * 1.25));
    await page.locator("canvas[data-phase10b-home-renderer='webgl2']").waitFor({ state: "attached", timeout: 10_000 });
    await page.waitForFunction(() => ["ready", "failed"].includes(document.querySelector("canvas[data-phase10b-home-renderer='webgl2']")?.getAttribute("data-renderer-state") ?? ""), null, { timeout: 10_000 });
    await page.waitForTimeout(150);
    engineB = await page.evaluate((start) => {
      const canvas = document.querySelector("canvas[data-phase10b-home-renderer='webgl2']");
      const resources = performance.getEntriesByType("resource").filter((entry) => entry.startTime > start);
      const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
      const js = resources.filter((entry) => /\.js(?:\?|$)/.test(entry.name));
      const images = resources.filter((entry) => entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
      return {
        trigger: "Genuine scroll into the Home signature passage after initial load",
        rendererState: canvas?.getAttribute("data-renderer-state") ?? "missing",
        initializationMilliseconds: Number(canvas?.getAttribute("data-initialization-ms") ?? NaN),
        deferredTransferBytes: sum(resources),
        deferredClientJsTransferBytes: sum(js),
        deferredImageTransferBytes: sum(images),
        deferredRequestCount: resources.length,
        continuousAnimationLoop: false,
      };
    }, cutoff);
    await context.close();
  }
} finally {
  await browser.close();
}

const evaluated = results.map((result) => ({
  ...result,
  pass: {
    initialTransfer: result.initialTransferBytes <= budgets.discoveryInitialTransferBytes,
    clientJs: result.clientJsTransferBytes <= budgets.discoveryClientJsTransferBytes,
    lcpImage: result.largestInitialImageTransferBytes <= budgets.lcpImageTransferBytes,
    fonts: result.fontTransferBytes <= budgets.fontTransferBytes,
    thirdPartyJs: result.thirdPartyClientJsBytes === budgets.thirdPartyClientJsBytes,
    lcp: (result.lcp?.milliseconds ?? Infinity) <= budgets.lcpMilliseconds,
    cls: result.cls <= budgets.cls,
    tbt: result.totalBlockingTimeMilliseconds <= budgets.totalBlockingTimeMilliseconds,
  },
}));
const report = {
  measuredAt: new Date().toISOString(),
  productionBuildContext: "pnpm build followed by pnpm start --port 3100; local optimized Next.js production server",
  methodology: "Local optimized Next.js build; fresh Chromium context per route; 390x844; cache disabled cold-load diagnostic; reduced-motion baseline; PerformanceResourceTiming wire transfer and buffered paint/layout/long-task observers; one run per route. Warm-cache results were not measured and are not inferred.",
  budgets,
  results: evaluated,
  engineB,
  fieldData: "UNAVAILABLE — no Wave 1 public deployment or real-user field dataset",
  allPass: evaluated.every((result) => Object.values(result.pass).every(Boolean)),
};

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "route-budget.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
