import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase10d-wave2-owner-review");
const screenshotDirectory = resolve(outputDirectory, "screenshots");
const boardDirectory = resolve(outputDirectory, "boards");
const videoDirectory = resolve(outputDirectory, "video");
const baselineDirectory = resolve("artifacts/phase10d-wave2-baseline/screenshots");
const checkpointSha = "b32e027bef32eb8274cae93922ef5a1c68b1bae4";
const currentHead = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const routes = [
  { name: "Grove Pavilion", slug: "grove-pavilion", route: "/stays/grove-pavilion" },
  { name: "Pool Villa", slug: "pool-villa", route: "/stays/pool-villa" },
  { name: "Family Pool Villa", slug: "family-pool-villa", route: "/stays/family-pool-villa" },
  { name: "Dalisara House", slug: "dalisara-house", route: "/stays/dalisara-house" },
];
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
  tablet: { width: 768, height: 1024 },
};

await Promise.all([
  mkdir(screenshotDirectory, { recursive: true }),
  mkdir(boardDirectory, { recursive: true }),
  mkdir(videoDirectory, { recursive: true }),
]);

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

async function imageMetadata(path) {
  const [buffer, details] = await Promise.all([readFile(path), stat(path)]);
  return { path, bytes: details.size, sha256: sha256(buffer) };
}

async function waitForImages(page) {
  await page.waitForFunction(
    () => Array.from(document.images)
      .filter((image) => {
        const bounds = image.getBoundingClientRect();
        return bounds.bottom > 0 && bounds.top < window.innerHeight;
      })
      .every((image) => image.complete && image.naturalWidth > 0),
    null,
    { timeout: 10_000 },
  );
}

async function captureState(browser, route, viewportName, stateName, target) {
  const viewport = viewports[viewportName];
  const context = await browser.newContext({ viewport, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await page.goto(`${baseURL}${route.route}`, { waitUntil: "networkidle" });
  if (target) {
    await page.locator(target).scrollIntoViewIfNeeded();
  } else {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }
  await waitForImages(page);
  await page.waitForTimeout(900);
  const scrollY = await page.evaluate(() => window.scrollY);
  const assetIds = await page.locator("[data-media-id]").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-media-id")));
  const path = resolve(screenshotDirectory, `${route.slug}-${viewportName}-${stateName}-${viewport.width}x${viewport.height}.png`);
  await page.screenshot({ path });
  await context.close();
  return {
    kind: stateName,
    route: route.route,
    viewport,
    reducedMotion: "no-preference",
    scrollY,
    assetIds,
    ...await imageMetadata(path),
  };
}

async function makeBoard(browser, { title, entries, fileName, viewport }) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const cards = [];
  for (const entry of entries) {
    const source = await readFile(entry.path);
    cards.push(`<figure><img src="data:image/png;base64,${source.toString("base64")}" alt=""><figcaption>${entry.label}</figcaption></figure>`);
  }
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box}body{margin:0;padding:34px;background:#17342d;color:#fffdf8;font-family:Arial,sans-serif}
    h1{margin:0 0 24px;font:400 34px Georgia,serif}.grid{display:grid;grid-template-columns:repeat(${entries.length === 5 ? 5 : 2},minmax(0,1fr));gap:18px}
    figure{margin:0;background:#fffdf8;border:1px solid #708078}img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
    figcaption{padding:12px;color:#17342d;font-weight:700;font-size:15px}
  </style></head><body><h1>${title}</h1><div class="grid">${cards.join("")}</div></body></html>`);
  const path = resolve(boardDirectory, fileName);
  await page.screenshot({ path, fullPage: true });
  await context.close();
  return imageMetadata(path);
}

async function captureRecording(browser) {
  const temporaryDirectory = resolve(videoDirectory, "capture");
  await mkdir(temporaryDirectory, { recursive: true });
  const context = await browser.newContext({
    viewport: viewports.desktop,
    reducedMotion: "no-preference",
    recordVideo: { dir: temporaryDirectory, size: viewports.desktop },
  });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(`${baseURL}${route.route}`, { waitUntil: "networkidle" });
    await waitForImages(page);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(5_000);
    for (let step = 0; step < 12; step += 1) {
      await page.mouse.wheel(0, 430);
      await page.waitForTimeout(450);
    }
    await page.waitForTimeout(2_000);
  }
  const video = page.video();
  await context.close();
  if (!video) throw new Error("Playwright did not create the Wave 2 recording");
  const path = resolve(videoDirectory, "accommodation-family-desktop-1440x900.webm");
  await rename(await video.path(), path);
  return imageMetadata(path);
}

const browser = await chromium.launch();
const captures = [];

try {
  for (const route of routes) {
    captures.push(await captureState(browser, route, "desktop", "opening", null));
    captures.push(await captureState(browser, route, "desktop", "story", "[data-accommodation-story]"));
    captures.push(await captureState(browser, route, "desktop", "rates", "[data-accommodation-rates]"));
    captures.push(await captureState(browser, route, "mobile", "opening", null));
    captures.push(await captureState(browser, route, "mobile", "progression", "[data-accommodation-story]"));
    captures.push(await captureState(browser, route, "tablet", "representative", "[data-accommodation-story]"));
  }

  const shore = { name: "Shore Pavilion", slug: "shore-pavilion", route: "/stays/shore-pavilion" };
  const shoreCapture = await captureState(browser, shore, "desktop", "opening", null);
  captures.push(shoreCapture);

  const baselineBoard = await makeBoard(browser, {
    title: "Pre-Wave-2 accommodation baseline",
    entries: routes.map((route) => ({
      label: route.name,
      path: resolve(baselineDirectory, `${route.slug}-desktop-1440x900.png`),
    })),
    fileName: "pre-wave2-baseline-board.png",
    viewport: { width: 1800, height: 1100 },
  });

  const finalEntries = [routes[0], shore, ...routes.slice(1)].map((route) => ({
    label: route.name,
    path: resolve(screenshotDirectory, `${route.slug}-desktop-opening-1440x900.png`),
  }));
  const finalBoard = await makeBoard(browser, {
    title: "Final Dalisara accommodation family",
    entries: finalEntries,
    fileName: "final-accommodation-family-board.png",
    viewport: { width: 2200, height: 650 },
  });
  const recording = await captureRecording(browser);

  const manifest = {
    createdAt: new Date().toISOString(),
    source: "Phase 10D Wave 2 local optimized production build",
    baseURL,
    checkpointSha,
    currentHead,
    browser: `Chromium ${browser.version()}`,
    captures,
    boards: { baseline: await baselineBoard, final: await finalBoard },
    recording: await recording,
  };
  await writeFile(resolve(outputDirectory, "capture-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(JSON.stringify(manifest, null, 2));
} finally {
  await browser.close();
}
