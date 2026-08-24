import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baselineRoot = resolve("artifacts/phase10d-wave2-baseline/performance");
const finalRoot = resolve("artifacts/phase10d-wave2-owner-review/performance");
const accessibilityRoot = resolve("artifacts/phase10d-wave2-owner-review/accessibility");

const [baselineTransfer, finalTransfer, baselineLighthouse, finalLighthouse] = await Promise.all([
  readFile(resolve(baselineRoot, "route-budget.json"), "utf8").then(JSON.parse),
  readFile(resolve(finalRoot, "route-budget.json"), "utf8").then(JSON.parse),
  readFile(resolve(baselineRoot, "lighthouse/summary.json"), "utf8").then(JSON.parse),
  readFile(resolve(finalRoot, "lighthouse/summary.json"), "utf8").then(JSON.parse),
]);

function transferValues(route, phase) {
  const metrics = phase === "baseline" ? route.summary : route.median;
  return {
    initialTransferBytes: metrics.initialTransferBytes,
    automaticBackgroundTransferBytes: metrics.automaticBackgroundTransferBytes,
    clientJsTransferBytes: metrics.clientJsTransferBytes,
    largestImageTransferBytes: metrics.largestImageTransferBytes,
    totalImageTransferBytes: metrics.totalImageTransferBytes,
    lcpImageTransferBytes: metrics.lcpImageTransferBytes,
    fontTransferBytes: metrics.fontTransferBytes,
    thirdPartyClientJsBytes: metrics.thirdPartyClientJsBytes,
  };
}

const routes = finalTransfer.routes.map((finalRoute) => {
  const baselineRoute = baselineTransfer.routes.find((route) => route.route === finalRoute.route);
  const baselineLab = baselineLighthouse.routes.find((route) => route.route === finalRoute.route);
  const finalLab = finalLighthouse.routes.find((route) => route.route === finalRoute.route);
  if (!baselineRoute || !baselineLab || !finalLab) throw new Error(`Incomplete comparison evidence for ${finalRoute.route}`);

  return {
    name: finalRoute.name,
    route: finalRoute.route,
    baseline: {
      ...transferValues(baselineRoute, "baseline"),
      lighthouseMedian: baselineLab.median,
      lighthouseWorst: baselineLab.worst,
    },
    final: {
      ...transferValues(finalRoute, "final"),
      lighthouseMedian: finalLab.median,
      lighthouseWorst: finalLab.worst,
    },
    finalTransferBudgetPass: finalRoute.transferBudgetPass,
    finalLighthouseMedianBudgetPass: finalLab.pass,
    finalBudgetVerdict: finalRoute.allTransferBudgetsPass && finalLab.allMedianBudgetsPass ? "PASS" : "FAIL",
  };
});

const performanceReport = {
  generatedAt: new Date().toISOString(),
  checkpointSha: "b32e027bef32eb8274cae93922ef5a1c68b1bae4",
  currentHead: finalTransfer.currentHead,
  methodology: {
    transfer: finalTransfer.methodology,
    lighthouse: finalLighthouse.conditions,
    boundary: finalLighthouse.evidenceBoundary,
  },
  budgets: {
    transfer: finalTransfer.budgets,
    lighthouse: finalLighthouse.budgets,
  },
  routes,
  allFinalBudgetsPass: routes.every((route) => route.finalBudgetVerdict === "PASS"),
  syntheticFieldBoundary: "LOCAL SYNTHETIC evidence only. Lighthouse TBT is not INP. Wave 2 field data is unavailable because Wave 2 is not deployed.",
};

function passedCount(log) {
  const match = log.match(/(\d+) passed/);
  return match ? Number(match[1]) : null;
}

const [wave2Log, freezeLog] = await Promise.all([
  readFile(resolve(accessibilityRoot, "wave2-playwright.txt"), "utf8"),
  readFile(resolve(accessibilityRoot, "wave1-shore-regression.txt"), "utf8"),
]);
const accessibilityReport = {
  generatedAt: new Date().toISOString(),
  target: "WCAG 2.2 AA",
  certificationBoundary: "Automated and direct-inspection evidence; not a formal conformance certification.",
  automated: {
    wave2: {
      command: "pnpm exec playwright test tests/phase10d-wave2.spec.ts --project=chromium --project=firefox --project=webkit",
      passed: passedCount(wave2Log),
      result: passedCount(wave2Log) === 72 ? "PASS" : "REVIEW REQUIRED",
    },
    wave1ShoreRegression: {
      command: "pnpm exec playwright test tests/phase10d-wave1.spec.ts tests/phase10d-shore-final.spec.ts --project=chromium --project=firefox --project=webkit",
      passed: passedCount(freezeLog),
      result: passedCount(freezeLog) === 72 ? "PASS" : "REVIEW REQUIRED",
    },
    coverage: [
      "semantic structure and heading order",
      "canonical facts, pricing, and actions",
      "serious and critical axe findings at desktop and mobile",
      "keyboard and visible focus",
      "coarse-pointer target sizing",
      "320 CSS px reflow and 200%-equivalent reflow",
      "WCAG text-spacing override",
      "prefers-reduced-motion and animation-off",
      "forced colors",
      "JavaScript-off and image-failure baselines",
      "alternative text and decorative proxy treatment",
      "runtime, console, and same-origin request boundary",
    ],
  },
  directInspection: {
    evidence: [
      "24 route screenshots at desktop, mobile, and tablet states",
      "pre-Wave-2 and final accommodation-family comparison boards",
      "51.92-second 1440x900 continuous route recording",
    ],
    result: "PASS — no observed clipping, overlap, unreadable decision content, or route-identity collapse in the retained evidence.",
  },
  knownBlockingIssues: [],
};

await Promise.all([
  mkdir(finalRoot, { recursive: true }),
  mkdir(accessibilityRoot, { recursive: true }),
]);
await Promise.all([
  writeFile(resolve(finalRoot, "baseline-vs-final.json"), `${JSON.stringify(performanceReport, null, 2)}\n`),
  writeFile(resolve(accessibilityRoot, "summary.json"), `${JSON.stringify(accessibilityReport, null, 2)}\n`),
]);

console.log(JSON.stringify({
  performance: { routes: performanceReport.routes.map(({ name, finalBudgetVerdict }) => ({ name, finalBudgetVerdict })), allFinalBudgetsPass: performanceReport.allFinalBudgetsPass },
  accessibility: accessibilityReport,
}, null, 2));
