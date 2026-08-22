import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase6-owner-review/performance");
const runCount = 5;

await mkdir(outputDirectory, { recursive: true });

for (let run = 1; run <= runCount; run += 1) {
  const outputPath = resolve(outputDirectory, `stays-mobile-run-${run}.json`);
  const result = spawnSync("pnpm", [
    "dlx",
    "lighthouse@13.4.1",
    `${baseURL}/stays`,
    "--only-categories=performance",
    "--output=json",
    `--output-path=${outputPath}`,
    "--quiet",
    "--chrome-flags=--headless",
  ], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const runs = [];
for (let run = 1; run <= runCount; run += 1) {
  const report = JSON.parse(await readFile(resolve(outputDirectory, `stays-mobile-run-${run}.json`), "utf8"));
  runs.push({
    run,
    lighthouseVersion: report.lighthouseVersion,
    fetchTime: report.fetchTime,
    performance: Math.round(report.categories.performance.score * 100),
    lcpMilliseconds: report.audits["largest-contentful-paint"].numericValue,
    fcpMilliseconds: report.audits["first-contentful-paint"].numericValue,
    cls: report.audits["cumulative-layout-shift"].numericValue,
    tbtMilliseconds: report.audits["total-blocking-time"].numericValue,
    lcpElement: report.audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.nodeLabel ?? null,
  });
}

const sortedLcp = runs.map((run) => run.lcpMilliseconds).sort((a, b) => a - b);
const summary = {
  conditions: "Lighthouse 13.4.1 default mobile simulated throttling, local production build, cold/default storage, five independent runs",
  route: "/stays",
  approvedTargetMilliseconds: 2500,
  runs,
  medianLcpMilliseconds: sortedLcp[Math.floor(sortedLcp.length / 2)],
  worstLcpMilliseconds: sortedLcp.at(-1),
};

await writeFile(resolve(outputDirectory, "stays-mobile-summary.json"), `${JSON.stringify(summary, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
