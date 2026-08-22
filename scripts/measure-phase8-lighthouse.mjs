import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const label = process.env.DALISARA_LIGHTHOUSE_LABEL ?? "final";
const outputDirectory = resolve("artifacts/phase8-release-readiness/lighthouse", label);
const runCount = 5;
const allRoutes = [
  { slug: "home", path: "/" },
  { slug: "stays", path: "/stays" },
  { slug: "shore-pavilion", path: "/stays/shore-pavilion" },
  { slug: "destination", path: "/destination" },
  { slug: "plan-your-stay", path: "/plan-your-stay" },
];
const routeFilter = process.env.DALISARA_LIGHTHOUSE_ROUTES?.split(",").filter(Boolean);
const routes = routeFilter?.length ? allRoutes.filter((route) => routeFilter.includes(route.slug)) : allRoutes;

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

const summaries = [];
for (const route of routes) {
  const runs = [];
  for (let run = 1; run <= runCount; run += 1) {
    const report = JSON.parse(await readFile(resolve(outputDirectory, `${route.slug}-run-${run}.json`), "utf8"));
    runs.push({
      run,
      lighthouseVersion: report.lighthouseVersion,
      fetchTime: report.fetchTime,
      performance: Math.round(report.categories.performance.score * 100),
      lcpMilliseconds: report.audits["largest-contentful-paint"].numericValue,
      cls: report.audits["cumulative-layout-shift"].numericValue,
      tbtMilliseconds: report.audits["total-blocking-time"].numericValue,
      lcpElement: report.audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.nodeLabel ?? null,
    });
  }
  const median = (key) => [...runs].sort((a, b) => a[key] - b[key])[Math.floor(runs.length / 2)][key];
  const worst = (key) => Math.max(...runs.map((run) => run[key]));
  summaries.push({
    route: route.path,
    runs,
    median: { lcpMilliseconds: median("lcpMilliseconds"), cls: median("cls"), tbtMilliseconds: median("tbtMilliseconds") },
    worst: { lcpMilliseconds: worst("lcpMilliseconds"), cls: worst("cls"), tbtMilliseconds: worst("tbtMilliseconds") },
  });
}

const summary = {
  label,
  conditions: "Lighthouse 13.4.1 default mobile simulated throttling and CPU slowdown; local production build; cold/default storage; five independent runs per route",
  runCount,
  routes: summaries,
};
await writeFile(resolve(outputDirectory, "summary.json"), `${JSON.stringify(summary, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
