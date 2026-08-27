import { chromium } from "@playwright/test";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const root = resolve("artifacts/phase10d-wave3-owner-review");
const screenshotDirectory = resolve(root, "screenshots");
const boardDirectory = resolve(root, "boards");
const videoDirectory = resolve(root, "recording");
const routes = [
  { name: "our-place", route: "/about", defining: "section[class*='propertyMap']", practical: "div[class*='semanticRoute']" },
  { name: "destination", route: "/destination", defining: "section[class*='longBeach']", practical: "section[class*='conditions'] li:nth-child(2)" },
  { name: "dining", route: "/dining", defining: "section[class*='point']", practical: "section[class*='day']" },
  { name: "wellness", route: "/wellness", defining: "section[class*='sanctuary']", practical: "section[class*='spaces']" },
  { name: "getting-here", route: "/getting-here", defining: "section[class*='guidance']", practical: "section[class*='transfers']" },
];

await Promise.all([screenshotDirectory, boardDirectory, videoDirectory].map((directory) => mkdir(directory, { recursive: true })));

const browser = await chromium.launch();
const manifest = [];

async function settle(page) {
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0), null, { timeout: 10_000 });
  await page.waitForTimeout(180);
}

async function capture(page, route, label, selector) {
  await page.goto(`${baseURL}${route.route}`, { waitUntil: "networkidle" });
  await settle(page);
  if (selector) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    await page.waitForTimeout(180);
  }
  const path = resolve(screenshotDirectory, `${route.name}-${label}.png`);
  await page.screenshot({ path });
  manifest.push({ route: route.route, label, path });
  return path;
}

try {
  for (const route of routes) {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const desktopPage = await desktop.newPage();
    await capture(desktopPage, route, "desktop-first-1440x900");
    await capture(desktopPage, route, "desktop-defining-1440x900", route.defining);
    await capture(desktopPage, route, "desktop-practical-1440x900", route.practical);
    await desktop.close();

    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobilePage = await mobile.newPage();
    await capture(mobilePage, route, "mobile-first-390x844");
    await capture(mobilePage, route, "mobile-progression-390x844", route.defining);
    await mobile.close();

    const tablet = await browser.newContext({ viewport: { width: 768, height: 1024 } });
    const tabletPage = await tablet.newPage();
    await capture(tabletPage, route, "tablet-representative-768x1024", route.defining);
    await tablet.close();
  }

  async function createBoard(name, title, paths, width) {
    const cards = await Promise.all(paths.map(async (path) => ({
      label: basename(path).replace(/\.png$/, "").replaceAll("-", " "),
      data: (await readFile(path)).toString("base64"),
    })));
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    await page.setContent(`<style>body{margin:0;padding:32px;background:#17342d;color:#fffdf8;font:14px Arial}h1{margin:0 0 24px;font:42px Georgia}.grid{display:grid;grid-template-columns:repeat(${cards.length > 2 ? 5 : 2},1fr);gap:18px}.card{background:#fffdf8;color:#17342d;padding:10px}.card img{display:block;width:100%;height:auto}.card p{margin:9px 0 0;font-weight:700;text-transform:uppercase;font-size:10px;letter-spacing:.08em}</style><h1>${title}</h1><div class="grid">${cards.map((card) => `<div class="card"><img src="data:image/png;base64,${card.data}"><p>${card.label}</p></div>`).join("")}</div>`);
    await page.waitForTimeout(100);
    const path = resolve(boardDirectory, `${name}.png`);
    await page.screenshot({ path, fullPage: true });
    await context.close();
    return path;
  }

  const baselineFirstViews = routes.map((route) => resolve("artifacts/phase10d-wave3-baseline/screenshots", `${route.name}-desktop-1440x900.png`));
  const finalFirstViews = routes.map((route) => resolve(screenshotDirectory, `${route.name}-desktop-first-1440x900.png`));
  const baselineBoard = await createBoard("pre-wave3-baseline-board", "Pre-Wave 3 baseline", baselineFirstViews, 1800);
  const finalBoard = await createBoard("final-wave3-route-board", "Final Wave 3 route openings", finalFirstViews, 1800);
  const geographyBoard = await createBoard("geography-truth-board", "Internal property orientation / regional journey orientation", [
    resolve(screenshotDirectory, "our-place-desktop-defining-1440x900.png"),
    resolve(screenshotDirectory, "getting-here-desktop-first-1440x900.png"),
  ], 1600);

  const recordingContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: videoDirectory, size: { width: 1440, height: 900 } } });
  const recordingPage = await recordingContext.newPage();
  const video = recordingPage.video();
  for (const route of routes) {
    await recordingPage.goto(`${baseURL}${route.route}`, { waitUntil: "networkidle" });
    await settle(recordingPage);
    await recordingPage.waitForTimeout(1_000);
    await recordingPage.locator(route.defining).scrollIntoViewIfNeeded();
    await recordingPage.waitForTimeout(1_000);
  }
  await recordingPage.close();
  const generatedVideoPath = await video.path();
  await recordingContext.close();
  const recordingPath = resolve(videoDirectory, "wave3-place-hospitality-desktop.webm");
  await rename(generatedVideoPath, recordingPath);

  const evidence = { createdAt: new Date().toISOString(), manifest, boards: [baselineBoard, finalBoard, geographyBoard], recording: recordingPath };
  await writeFile(resolve(root, "manifest.json"), `${JSON.stringify(evidence, null, 2)}\n`);
  console.log(JSON.stringify(evidence, null, 2));
} finally {
  await browser.close();
}
