import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const phase = process.env.DALISARA_WAVE4_MEASUREMENT_PHASE ?? "baseline";
const outputDirectory = resolve(`artifacts/phase10d-wave4-${phase}/performance`);
const isBaseline = phase === "baseline";
const routes = [
  ["Accessibility", "/accessibility"],
  ["FAQ", isBaseline ? "/policies" : "/faq"],
  ["Policies", "/policies"],
  ["Contact", "/contact"],
  ["Privacy", "/privacy"],
  ["Project Note", "/project-note"],
];
const budgets = {
  initialTransferBytes: 1_572_864,
  clientJsTransferBytes: 153_600,
  largestImageTransferBytes: 358_400,
  fontTransferBytes: 163_840,
  lcpMilliseconds: 2_500,
  cls: 0.1,
  tbtMilliseconds: 200,
  thirdPartyClientJsBytes: 0,
};

function median(values) {
  const ordered = [...values].sort((a, b) => a - b);
  return ordered[Math.floor(ordered.length / 2)];
}

function installObservers() {
  window.__wave4Metrics = { cls: 0, lcp: null, lcpElement: null, longTasks: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__wave4Metrics.cls += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    const entry = list.getEntries().at(-1);
    if (!entry) return;
    window.__wave4Metrics.lcp = entry.startTime;
    window.__wave4Metrics.lcpElement = entry.element
      ? `${entry.element.tagName.toLowerCase()}${entry.element.textContent?.trim() ? `: ${entry.element.textContent.trim().slice(0, 100)}` : ""}`
      : null;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    window.__wave4Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
  }).observe({ type: "longtask", buffered: true });
}

const browser = await chromium.launch();
const results = [];

try {
  for (const [name, route] of routes) {
    const runs = [];
    for (let index = 0; index < 5; index += 1) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
      const page = await context.newPage();
      const client = await context.newCDPSession(page);
      await client.send("Network.setCacheDisabled", { cacheDisabled: true });
      await page.addInitScript(installObservers);
      const response = await page.goto(`${baseURL}${route}`, { waitUntil: "load" });
      await page.waitForTimeout(1_500);
      runs.push(await page.evaluate(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const resources = performance.getEntriesByType("resource");
        const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
        const automatic = resources.filter((entry) => entry.startTime > navigation.loadEventEnd);
        const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
        const scripts = initial.filter((entry) => /\.js(?:\?|$)/.test(entry.name));
        const fonts = initial.filter((entry) => /\.woff2(?:\?|$)/.test(entry.name));
        const images = initial.filter((entry) => entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
        const thirdPartyScripts = scripts.filter((entry) => new URL(entry.name).origin !== location.origin);
        return {
          initialTransferBytes: (navigation.transferSize ?? 0) + sum(initial),
          automaticBackgroundTransferBytes: sum(automatic),
          clientJsTransferBytes: sum(scripts),
          largestImageTransferBytes: Math.max(0, ...images.map((entry) => entry.transferSize)),
          imageTransferBytes: sum(images),
          fontTransferBytes: sum(fonts),
          lcpMilliseconds: window.__wave4Metrics.lcp,
          lcpElement: window.__wave4Metrics.lcpElement,
          cls: Number(window.__wave4Metrics.cls.toFixed(4)),
          tbtMilliseconds: Math.round(window.__wave4Metrics.longTasks.reduce((total, duration) => total + Math.max(0, duration - 50), 0)),
          thirdPartyClientJsBytes: sum(thirdPartyScripts),
        };
      }));
      runs.at(-1).status = response?.status();
      await context.close();
    }
    const numericKeys = Object.keys(runs[0]).filter((key) => typeof runs[0][key] === "number" && key !== "status");
    const summary = Object.fromEntries(numericKeys.map((key) => [key, median(runs.map((run) => run[key]))]));
    summary.lcpElement = runs.map((run) => run.lcpElement).find(Boolean) ?? null;
    summary.status = runs[0].status;
    const pass = {
      routeStatus: summary.status === 200,
      initialTransfer: summary.initialTransferBytes <= budgets.initialTransferBytes,
      clientJs: summary.clientJsTransferBytes <= budgets.clientJsTransferBytes,
      largestImage: summary.largestImageTransferBytes <= budgets.largestImageTransferBytes,
      fonts: summary.fontTransferBytes <= budgets.fontTransferBytes,
      lcp: summary.lcpMilliseconds <= budgets.lcpMilliseconds,
      cls: summary.cls <= budgets.cls,
      tbt: summary.tbtMilliseconds <= budgets.tbtMilliseconds,
      thirdPartyJs: summary.thirdPartyClientJsBytes === budgets.thirdPartyClientJsBytes,
    };
    results.push({ name, route, runs, median: summary, pass, allPass: Object.values(pass).every(Boolean) });
  }
} finally {
  await browser.close();
}

const report = {
  measuredAt: new Date().toISOString(),
  phase,
  methodology: "Five fresh cache-disabled Chromium contexts per utility responsibility at 390x844 with reduced motion against a local optimized production build. Resource Timing reports wire transfer; LCP, CLS, and long-task-derived TBT are local synthetic diagnostics, not field data or INP.",
  note: isBaseline ? "FAQ and Policies both map to the combined pre-Wave4 /policies route." : undefined,
  budgets,
  routes: results,
  allPass: results.every((route) => route.allPass),
  fieldData: "UNAVAILABLE — local-only Wave 4 branch",
};

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "route-budget.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
