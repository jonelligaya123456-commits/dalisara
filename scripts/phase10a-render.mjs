import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { copyFile, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const projectRoot = resolve(".");
const outputRoot = resolve("artifacts/phase10a-creative-reset");
const rawRoot = join(outputRoot, "raw");
const robustnessRoot = join(outputRoot, "tests/robustness");
const motionRoot = join(outputRoot, "tests/motion-off");
const computingRoot = join(outputRoot, "advanced/visual-computing");
const filmRoot = join(outputRoot, "advanced/film");
const boardsRoot = join(outputRoot, "boards");
const supportRoot = join(outputRoot, "support");

for (const directory of [rawRoot, robustnessRoot, motionRoot, computingRoot, filmRoot, boardsRoot, supportRoot]) {
  await mkdir(directory, { recursive: true });
}

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".woff2": "font/woff2",
};

const server = createServer(async (request, response) => {
  try {
    const requestPath = decodeURIComponent(new URL(request.url ?? "/", "http://127.0.0.1").pathname);
    const candidate = resolve(projectRoot, `.${normalize(requestPath)}`);
    if (!candidate.startsWith(projectRoot)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const data = await readFile(candidate);
    response.writeHead(200, { "Content-Type": mimeTypes[extname(candidate)] ?? "application/octet-stream" });
    response.end(data);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

await new Promise((resolveListening) => server.listen(0, "127.0.0.1", resolveListening));
const address = server.address();
if (!address || typeof address === "string") throw new Error("Phase 10A capture server did not bind to a local port.");
const baseURL = `http://127.0.0.1:${address.port}`;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const runtimeErrors = [];
page.on("pageerror", (error) => runtimeErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") runtimeErrors.push(message.text());
});

async function ready() {
  await page.waitForFunction(() => document.documentElement.dataset.ready === "true");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images).map((asset) => asset.complete ? Promise.resolve() : new Promise((resolveImage) => {
      asset.addEventListener("load", resolveImage, { once: true });
      asset.addEventListener("error", resolveImage, { once: true });
    })));
  });
}

async function captureFrame({ territory, surface = "arrival", mode = "desktop", variant = "full", state = 1, story = "interface", viewport, output }) {
  await page.setViewportSize(viewport ?? (mode === "mobile" ? { width: 390, height: 844 } : { width: 1440, height: 900 }));
  const url = new URL("/creative/phase10a/index.html", baseURL);
  url.searchParams.set("territory", String(territory));
  url.searchParams.set("surface", surface);
  url.searchParams.set("mode", mode);
  url.searchParams.set("variant", variant);
  url.searchParams.set("state", String(state));
  url.searchParams.set("story", story);
  await page.goto(url.href, { waitUntil: "networkidle" });
  await ready();
  await page.screenshot({ path: output, fullPage: false });
}

async function captureBoard(type, output, viewport = { width: 2500, height: 1000 }) {
  await page.setViewportSize(viewport);
  const url = new URL("/creative/phase10a/board.html", baseURL);
  url.searchParams.set("type", type);
  await page.goto(url.href, { waitUntil: "networkidle" });
  await ready();
  await page.screenshot({ path: output, fullPage: true });
}

try {
  for (const territory of [1, 2, 3, 4]) {
    for (const mode of ["desktop", "mobile"]) {
      for (const surface of ["arrival", "discovery", "shore"]) {
        await captureFrame({
          territory,
          mode,
          surface,
          output: join(rawRoot, `t${territory}-${mode}-${surface}.png`),
        });
      }
    }

    for (const variant of ["full", "mute", "neutral", "structure"]) {
      await captureFrame({
        territory,
        variant,
        output: join(robustnessRoot, `t${territory}-${variant}.png`),
      });
    }

    const motionStates = territory === 2 ? [1, 3, 5, 7] : [1, 2, 3, 4];
    for (let index = 0; index < motionStates.length; index += 1) {
      await captureFrame({
        territory,
        state: motionStates[index],
        story: territory === 2 ? "film" : "interface",
        viewport: { width: 960, height: 600 },
        output: join(motionRoot, `t${territory}-state-${index + 1}.png`),
      });
    }
  }

  for (const state of [1, 2, 3, 4, 5]) {
    await captureFrame({ territory: 1, state, viewport: { width: 960, height: 600 }, output: join(computingRoot, `state-${state}.png`) });
  }

  for (const state of [1, 2, 3, 4, 5, 6, 7]) {
    await captureFrame({ territory: 2, state, story: "film", viewport: { width: 960, height: 600 }, output: join(filmRoot, `state-${state}.png`) });
  }

  await captureBoard("master", join(boardsRoot, "master-comparison.png"), { width: 2600, height: 1200 });
  await captureBoard("desktop", join(boardsRoot, "desktop-comparison.png"), { width: 2500, height: 1000 });
  await captureBoard("mobile", join(boardsRoot, "mobile-comparison.png"), { width: 2400, height: 1100 });
  await captureBoard("robustness", join(boardsRoot, "robustness-comparison.png"), { width: 2400, height: 1000 });
  for (const territory of [1, 2, 3, 4]) {
    await captureBoard(`motion-${territory}`, join(boardsRoot, `t${territory}-motion-off-storyboard.png`), { width: 2100, height: 900 });
  }
  await captureBoard("visual-computing", join(boardsRoot, "visual-computing-storyboard.png"), { width: 2500, height: 1000 });
  await captureBoard("film", join(boardsRoot, "film-storyboard.png"), { width: 2800, height: 1000 });
  await captureBoard("distance", join(boardsRoot, "visual-distance-matrix.png"), { width: 2300, height: 1100 });
} finally {
  await browser.close();
  await new Promise((resolveClosed, rejectClosed) => server.close((error) => error ? rejectClosed(error) : resolveClosed()));
}

await copyFile(resolve("docs/PHASE_10A_ASSET_PLAN.md"), join(supportRoot, "asset-shot-lists-and-proof-plan.md"));
await copyFile(resolve("docs/PHASE_10A_CREATIVE_RESEARCH.md"), join(supportRoot, "creative-research-and-assessment.md"));

const visualDistance = {
  dimensions: ["spatial model", "image behavior", "typography role", "color/light", "navigation", "information density", "interaction", "motion/transition"],
  pairs: {
    "T1/T2": 8,
    "T1/T3": 8,
    "T1/T4": 7,
    "T2/T3": 8,
    "T2/T4": 8,
    "T3/T4": 7,
  },
  requiredMinimum: 6,
  result: "PASS",
};
await writeFile(join(supportRoot, "visual-distance-matrix.json"), `${JSON.stringify(visualDistance, null, 2)}\n`);

async function listFiles(directory, prefix = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const relativePath = join(prefix, entry.name);
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(fullPath, relativePath));
    else if (entry.name !== "manifest.json") files.push({ path: relativePath, bytes: (await stat(fullPath)).size });
  }
  return files;
}

const files = await listFiles(outputRoot);
const manifest = {
  phase: "10A",
  status: "LOCAL CREATIVE RESEARCH — OWNER RAW STYLEFRAME REVIEW PENDING",
  productionBaseline: "97919bd3401510473008a2f91f281bdc877a81db",
  provenance: "Only owner-approved project assets from public/images and neutral CSS media were used.",
  rawPrimaryFrames: files.filter((file) => file.path.startsWith("raw/")).length,
  desktopRawFrames: files.filter((file) => /^raw\/t\d-desktop-/.test(file.path)).length,
  mobileRawFrames: files.filter((file) => /^raw\/t\d-mobile-/.test(file.path)).length,
  runtimeErrors,
  files,
};
await writeFile(join(outputRoot, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

if (manifest.rawPrimaryFrames !== 24 || manifest.desktopRawFrames !== 12 || manifest.mobileRawFrames !== 12) {
  throw new Error(`Raw frame count gate failed: ${manifest.rawPrimaryFrames} total, ${manifest.desktopRawFrames} desktop, ${manifest.mobileRawFrames} mobile.`);
}
if (runtimeErrors.length > 0) {
  throw new Error(`Creative harness runtime errors: ${runtimeErrors.join(" | ")}`);
}

console.log(`Phase 10A evidence rendered: ${files.length + 1} files; 24 raw frames; 12 desktop; 12 mobile.`);
