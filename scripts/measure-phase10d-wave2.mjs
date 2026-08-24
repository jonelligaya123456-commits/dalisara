import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { arch, cpus, platform, release } from "node:os";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const phase = process.env.DALISARA_WAVE2_MEASUREMENT_PHASE ?? "baseline";

if (phase !== "baseline" && phase !== "final") {
  throw new Error("DALISARA_WAVE2_MEASUREMENT_PHASE must be baseline or final");
}

const outputDirectory = phase === "baseline"
  ? resolve("artifacts/phase10d-wave2-baseline/performance")
  : resolve("artifacts/phase10d-wave2-owner-review/performance");
const routes = [
  { name: "Grove Pavilion", route: "/stays/grove-pavilion" },
  { name: "Pool Villa", route: "/stays/pool-villa" },
  { name: "Family Pool Villa", route: "/stays/family-pool-villa" },
  { name: "Dalisara House", route: "/stays/dalisara-house" },
];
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
  window.__wave2Metrics = { cls: 0, lcp: null, longTasks: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) window.__wave2Metrics.cls += entry.value;
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    const entry = list.getEntries().at(-1);
    if (entry) {
      window.__wave2Metrics.lcp = {
        milliseconds: entry.startTime,
        url: entry.url || null,
        size: entry.size,
      };
    }
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    window.__wave2Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
  }).observe({ type: "longtask", buffered: true });
}

function median(values) {
  const ordered = [...values].sort((left, right) => left - right);
  return ordered[Math.floor(ordered.length / 2)];
}

function worst(values) {
  return Math.max(...values);
}

function nullableMedian(values) {
  const measured = values.filter((value) => value !== null);
  return measured.length ? median(measured) : null;
}

function nullableWorst(values) {
  const measured = values.filter((value) => value !== null);
  return measured.length ? worst(measured) : null;
}

const browser = await chromium.launch();
const routeResults = [];

try {
  for (const route of routes) {
    const runs = [];
    for (let run = 1; run <= 5; run += 1) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      const client = await context.newCDPSession(page);
      await client.send("Network.setCacheDisabled", { cacheDisabled: true });
      await page.addInitScript(observeMetrics);
      await page.goto(`${baseURL}${route.route}`, { waitUntil: "load" });
      await page.waitForTimeout(1_500);

      runs.push(await page.evaluate((runNumber) => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const resources = performance.getEntriesByType("resource");
        const initialResources = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
        const backgroundResources = resources.filter((entry) => entry.startTime > navigation.loadEventEnd);
        const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
        const isJavaScript = (entry) => /\.js(?:\?|$)/.test(entry.name);
        const isFont = (entry) => /\.woff2(?:\?|$)/.test(entry.name);
        const isImage = (entry) => entry.initiatorType === "img" || entry.name.includes("/_next/image?");
        const initialJavaScript = initialResources.filter(isJavaScript);
        const initialFonts = initialResources.filter(isFont);
        const backgroundJavaScript = backgroundResources.filter(isJavaScript);
        const backgroundImages = backgroundResources.filter(isImage);
        const allImages = resources.filter(isImage);
        const initialImages = initialResources.filter(isImage);
        const thirdPartyJavaScript = resources.filter(isJavaScript).filter((entry) => new URL(entry.name).origin !== location.origin);
        const lcpUrl = window.__wave2Metrics.lcp?.url;
        const lcpResource = lcpUrl
          ? allImages.find((entry) => entry.name === lcpUrl || decodeURIComponent(entry.name).includes(lcpUrl))
          : null;

        return {
          run: runNumber,
          initialTransferBytes: (navigation.transferSize ?? 0) + sum(initialResources),
          automaticBackgroundTransferBytes: sum(backgroundResources),
          clientJsTransferBytes: sum(initialJavaScript),
          automaticBackgroundClientJsTransferBytes: sum(backgroundJavaScript),
          largestInitialImageTransferBytes: Math.max(0, ...initialImages.map((entry) => entry.transferSize)),
          largestImageTransferBytes: Math.max(0, ...allImages.map((entry) => entry.transferSize)),
          totalImageTransferBytes: sum(allImages),
          automaticBackgroundImageTransferBytes: sum(backgroundImages),
          lcpImageTransferBytes: lcpResource?.transferSize ?? null,
          fontTransferBytes: sum(initialFonts),
          thirdPartyClientJsBytes: sum(thirdPartyJavaScript),
          lcp: window.__wave2Metrics.lcp,
          cls: Number(window.__wave2Metrics.cls.toFixed(4)),
          totalBlockingTimeMilliseconds: Math.round(
            window.__wave2Metrics.longTasks.reduce(
              (total, duration) => total + Math.max(0, duration - 50),
              0,
            ),
          ),
          requestCount: resources.length + 1,
          origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))],
        };
      }, run));
      await context.close();
    }

    const summary = {
      initialTransferBytes: median(runs.map((run) => run.initialTransferBytes)),
      automaticBackgroundTransferBytes: median(runs.map((run) => run.automaticBackgroundTransferBytes)),
      clientJsTransferBytes: median(runs.map((run) => run.clientJsTransferBytes)),
      automaticBackgroundClientJsTransferBytes: median(runs.map((run) => run.automaticBackgroundClientJsTransferBytes)),
      largestInitialImageTransferBytes: median(runs.map((run) => run.largestInitialImageTransferBytes)),
      largestImageTransferBytes: median(runs.map((run) => run.largestImageTransferBytes)),
      totalImageTransferBytes: median(runs.map((run) => run.totalImageTransferBytes)),
      automaticBackgroundImageTransferBytes: median(runs.map((run) => run.automaticBackgroundImageTransferBytes)),
      lcpImageTransferBytes: nullableMedian(runs.map((run) => run.lcpImageTransferBytes)),
      fontTransferBytes: median(runs.map((run) => run.fontTransferBytes)),
      thirdPartyClientJsBytes: median(runs.map((run) => run.thirdPartyClientJsBytes)),
      diagnosticLcpMilliseconds: nullableMedian(runs.map((run) => run.lcp?.milliseconds ?? null)),
      diagnosticCls: median(runs.map((run) => run.cls)),
      diagnosticTbtMilliseconds: median(runs.map((run) => run.totalBlockingTimeMilliseconds)),
      requestCount: median(runs.map((run) => run.requestCount)),
    };
    const worstRun = {
      initialTransferBytes: worst(runs.map((run) => run.initialTransferBytes)),
      automaticBackgroundTransferBytes: worst(runs.map((run) => run.automaticBackgroundTransferBytes)),
      clientJsTransferBytes: worst(runs.map((run) => run.clientJsTransferBytes)),
      automaticBackgroundClientJsTransferBytes: worst(runs.map((run) => run.automaticBackgroundClientJsTransferBytes)),
      largestInitialImageTransferBytes: worst(runs.map((run) => run.largestInitialImageTransferBytes)),
      largestImageTransferBytes: worst(runs.map((run) => run.largestImageTransferBytes)),
      totalImageTransferBytes: worst(runs.map((run) => run.totalImageTransferBytes)),
      automaticBackgroundImageTransferBytes: worst(runs.map((run) => run.automaticBackgroundImageTransferBytes)),
      lcpImageTransferBytes: nullableWorst(runs.map((run) => run.lcpImageTransferBytes)),
      fontTransferBytes: worst(runs.map((run) => run.fontTransferBytes)),
      thirdPartyClientJsBytes: worst(runs.map((run) => run.thirdPartyClientJsBytes)),
      diagnosticLcpMilliseconds: nullableWorst(runs.map((run) => run.lcp?.milliseconds ?? null)),
      diagnosticCls: worst(runs.map((run) => run.cls)),
      diagnosticTbtMilliseconds: worst(runs.map((run) => run.totalBlockingTimeMilliseconds)),
      requestCount: worst(runs.map((run) => run.requestCount)),
    };
    const pass = {
      initialTransfer: summary.initialTransferBytes <= budgets.discoveryInitialTransferBytes,
      clientJs: summary.clientJsTransferBytes <= budgets.discoveryClientJsTransferBytes,
      lcpImage: summary.lcpImageTransferBytes === null || summary.lcpImageTransferBytes <= budgets.lcpImageTransferBytes,
      fonts: summary.fontTransferBytes <= budgets.fontTransferBytes,
      thirdPartyJs: summary.thirdPartyClientJsBytes === budgets.thirdPartyClientJsBytes,
    };
    routeResults.push({
      ...route,
      runs,
      median: summary,
      worst: worstRun,
      origins: [...new Set(runs.flatMap((run) => run.origins))],
      transferBudgetPass: pass,
      allTransferBudgetsPass: Object.values(pass).every(Boolean),
    });
  }
} finally {
  await browser.close();
}

const report = {
  measuredAt: new Date().toISOString(),
  phase,
  checkpointSha: "b32e027bef32eb8274cae93922ef5a1c68b1bae4",
  currentHead: execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim(),
  productionBuildContext: "pnpm build followed by pnpm start --port 3100; local optimized Next.js production server",
  methodology: "Five fresh Chromium contexts per route; 390x844; prefers-reduced-motion; cache disabled; load-event initial-resource cutoff; automatic background resources measured separately through 1.5 seconds after load; Resource Timing wire transfer; median and worst values reported.",
  metricBoundary: "Local synthetic transfer evidence only. PerformanceObserver LCP, CLS, and custom long-task totals are retained as unthrottled diagnostics, not the authoritative timing gate. Lighthouse supplies the reported LCP/CLS/TBT gate; TBT is not INP. No field data is inferred.",
  machine: {
    platform: platform(), release: release(), architecture: arch(),
    cpu: cpus()[0]?.model ?? "unknown", logicalCpuCount: cpus().length, node: process.version,
  },
  budgets,
  routes: routeResults,
  allTransferBudgetsPass: routeResults.every((route) => route.allTransferBudgetsPass),
  fieldData: "UNAVAILABLE — no Wave 2 deployment or real-user field dataset",
};

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "route-budget.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
