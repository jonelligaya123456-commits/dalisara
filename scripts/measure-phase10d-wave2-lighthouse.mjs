import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { arch, cpus, platform, release } from "node:os";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const phase = process.env.DALISARA_WAVE2_MEASUREMENT_PHASE ?? "baseline";

if (phase !== "baseline" && phase !== "final") {
  throw new Error("DALISARA_WAVE2_MEASUREMENT_PHASE must be baseline or final");
}

const outputDirectory = phase === "baseline"
  ? resolve("artifacts/phase10d-wave2-baseline/performance/lighthouse")
  : resolve("artifacts/phase10d-wave2-owner-review/performance/lighthouse");
const runCount = 5;
const routes = [
  { slug: "grove-pavilion", path: "/stays/grove-pavilion" },
  { slug: "pool-villa", path: "/stays/pool-villa" },
  { slug: "family-pool-villa", path: "/stays/family-pool-villa" },
  { slug: "dalisara-house", path: "/stays/dalisara-house" },
];
const budgets = {
  lcpMilliseconds: 2_500,
  cls: 0.1,
  tbtMilliseconds: 200,
};

function median(runs, key) {
  const ordered = [...runs].sort((left, right) => left[key] - right[key]);
  return ordered[Math.floor(ordered.length / 2)][key];
}

function worst(runs, key) {
  return Math.max(...runs.map((run) => run[key]));
}

await mkdir(outputDirectory, { recursive: true });

for (const route of routes) {
  for (let run = 1; run <= runCount; run += 1) {
    const outputPath = resolve(outputDirectory, `${route.slug}-run-${run}.json`);
    const result = spawnSync("pnpm", [
      "dlx",
      "lighthouse@13.4.1",
      `${baseURL}${route.path}`,
      "--only-categories=performance",
      "--output=json",
      `--output-path=${outputPath}`,
      "--quiet",
      "--chrome-flags=--headless",
    ], { stdio: "inherit" });
    if (result.status !== 0) process.exit(result.status ?? 1);
  }
}

const routeSummaries = [];
for (const route of routes) {
  const runs = [];
  for (let run = 1; run <= runCount; run += 1) {
    const report = JSON.parse(
      await readFile(resolve(outputDirectory, `${route.slug}-run-${run}.json`), "utf8"),
    );
    runs.push({
      run,
      lighthouseVersion: report.lighthouseVersion,
      chromeVersion: report.environment?.hostUserAgent ?? null,
      fetchTime: report.fetchTime,
      performanceScore: Math.round(report.categories.performance.score * 100),
      lcpMilliseconds: report.audits["largest-contentful-paint"].numericValue,
      cls: report.audits["cumulative-layout-shift"].numericValue,
      tbtMilliseconds: report.audits["total-blocking-time"].numericValue,
      lcpElement:
        report.audits["lcp-breakdown-insight"]?.details?.items?.find((item) => item.type === "node")?.nodeLabel
        ?? report.audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.nodeLabel
        ?? null,
    });
  }

  const summary = {
    lcpMilliseconds: median(runs, "lcpMilliseconds"),
    cls: median(runs, "cls"),
    tbtMilliseconds: median(runs, "tbtMilliseconds"),
  };
  const worstRun = {
    lcpMilliseconds: worst(runs, "lcpMilliseconds"),
    cls: worst(runs, "cls"),
    tbtMilliseconds: worst(runs, "tbtMilliseconds"),
  };
  const pass = {
    lcp: summary.lcpMilliseconds <= budgets.lcpMilliseconds,
    cls: summary.cls <= budgets.cls,
    tbt: summary.tbtMilliseconds <= budgets.tbtMilliseconds,
  };
  routeSummaries.push({
    route: route.path,
    runs,
    median: summary,
    worst: worstRun,
    pass,
    allMedianBudgetsPass: Object.values(pass).every(Boolean),
  });
}

const report = {
  measuredAt: new Date().toISOString(),
  phase,
  baseURL,
  conditions: "Lighthouse 13.4.1 default mobile simulated throttling and CPU slowdown; local optimized production build; five independent runs per route",
  evidenceBoundary: "Local synthetic lab evidence only. Lighthouse TBT is a responsiveness proxy, not INP. No field data is inferred.",
  machine: {
    platform: platform(),
    release: release(),
    architecture: arch(),
    cpu: cpus()[0]?.model ?? "unknown",
    logicalCpuCount: cpus().length,
    node: process.version,
  },
  runCount,
  budgets,
  routes: routeSummaries,
  allMedianBudgetsPass: routeSummaries.every((route) => route.allMedianBudgetsPass),
  fieldData: "UNAVAILABLE — Wave 2 is not deployed and has no real-user field dataset",
};

await writeFile(resolve(outputDirectory, "summary.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
