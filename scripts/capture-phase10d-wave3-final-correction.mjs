import { chromium } from "@playwright/test";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const root = resolve("artifacts/phase10d-wave3-final-correction");
const screenshotDirectory = resolve(root, "screenshots");
const boardDirectory = resolve(root, "boards");
const videoDirectory = resolve(root, "recording");

await Promise.all([screenshotDirectory, boardDirectory, videoDirectory].map((directory) => mkdir(directory, { recursive: true })));

const browser = await chromium.launch();
const evidence = [];

async function settle(page) {
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0), null, { timeout: 10_000 });
  await page.waitForTimeout(300);
}

async function capture(page, route, name, selector) {
  await page.goto(`${baseURL}${route}`, { waitUntil: "networkidle" });
  await settle(page);
  if (selector) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
  }
  const path = resolve(screenshotDirectory, `${name}.png`);
  await page.screenshot({ path });
  evidence.push({ route, name, path });
  return path;
}

async function createBoard(name, title, items, columns) {
  const cards = await Promise.all(items.map(async ({ label, path }) => ({
    label,
    data: (await readFile(path)).toString("base64"),
  })));
  const context = await browser.newContext({ viewport: { width: 1800, height: 1000 } });
  const page = await context.newPage();
  await page.setContent(`<style>
    *{box-sizing:border-box}body{margin:0;padding:32px;background:#17342d;color:#fffdf8;font:14px Arial,sans-serif}
    h1{margin:0 0 24px;font:42px Georgia,serif}.grid{display:grid;grid-template-columns:repeat(${columns},minmax(0,1fr));gap:18px}
    .card{background:#fffdf8;color:#17342d;padding:10px}.card img{display:block;width:100%;height:auto}.card p{margin:9px 0 0;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
  </style><h1>${title}</h1><div class="grid">${cards.map((card) => `<div class="card"><img src="data:image/png;base64,${card.data}" alt=""><p>${card.label}</p></div>`).join("")}</div>`);
  const path = resolve(boardDirectory, `${name}.png`);
  await page.screenshot({ path, fullPage: true });
  await context.close();
  return path;
}

async function walk(page, distance, steps = 5) {
  const increment = Math.round(distance / steps);
  for (let index = 0; index < steps; index += 1) {
    await page.mouse.wheel(0, increment);
    await page.waitForTimeout(700);
  }
}

try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const desktopPage = await desktop.newPage();
  const ourPlaceDesktopFirst = await capture(desktopPage, "/about", "our-place-desktop-first-1440x900");
  const ourPlaceDesktopAtlas = await capture(desktopPage, "/about", "our-place-desktop-atlas-1440x900", "div[class*='mapFrame']");
  const diningDesktopFirst = await capture(desktopPage, "/dining", "dining-desktop-first-1440x900");
  await capture(desktopPage, "/dining", "dining-desktop-progression-1440x900", "section[class*='day']");
  const destinationDesktopFirst = await capture(desktopPage, "/destination", "destination-desktop-first-1440x900");
  const wellnessDesktopFirst = await capture(desktopPage, "/wellness", "wellness-desktop-first-1440x900");
  const gettingHereDesktopFirst = await capture(desktopPage, "/getting-here", "getting-here-desktop-first-1440x900");
  const gettingHereRegional = await capture(desktopPage, "/getting-here", "getting-here-desktop-regional-1440x900", "section[class*='guidance']");
  await desktop.close();

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mobilePage = await mobile.newPage();
  await capture(mobilePage, "/about", "our-place-mobile-first-390x844");
  await capture(mobilePage, "/about", "our-place-mobile-orientation-390x844", "div[class*='mapFrame']");
  await capture(mobilePage, "/dining", "dining-mobile-first-390x844");
  await capture(mobilePage, "/dining", "dining-mobile-progression-390x844", "section[class*='day']");
  await mobile.close();

  const wave3Board = await createBoard("corrected-wave3-first-view-board", "Corrected Wave 3 first views", [
    { label: "Our Place", path: ourPlaceDesktopFirst },
    { label: "Destination", path: destinationDesktopFirst },
    { label: "Dining", path: diningDesktopFirst },
    { label: "Wellness", path: wellnessDesktopFirst },
    { label: "Getting Here", path: gettingHereDesktopFirst },
  ], 5);
  const geographyBoard = await createBoard("corrected-geography-truth-board", "Fictional internal orientation / real regional journey", [
    { label: "Our Place internal orientation", path: ourPlaceDesktopAtlas },
    { label: "Getting Here regional journey", path: gettingHereRegional },
  ], 2);
  const destinationDiningBoard = await createBoard("destination-vs-dining-first-view", "Destination / Dining first-view distinction", [
    { label: "Destination", path: destinationDesktopFirst },
    { label: "Dining", path: diningDesktopFirst },
  ], 2);

  const recordingContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: videoDirectory, size: { width: 1440, height: 900 } },
  });
  const recordingPage = await recordingContext.newPage();
  const video = recordingPage.video();
  const sequence = [
    ["/about", 1650],
    ["/destination", 1250],
    ["/dining", 1350],
    ["/wellness", 1250],
    ["/getting-here", 1450],
  ];
  for (const [route, distance] of sequence) {
    await recordingPage.goto(`${baseURL}${route}`, { waitUntil: "networkidle" });
    await settle(recordingPage);
    await recordingPage.waitForTimeout(4_500);
    await walk(recordingPage, distance);
    await recordingPage.waitForTimeout(route === "/getting-here" ? 5_500 : 4_500);
  }
  await recordingPage.close();
  const generatedVideoPath = await video.path();
  await recordingContext.close();
  const recordingPath = resolve(videoDirectory, "wave3-final-correction-desktop-1440x900.webm");
  await rename(generatedVideoPath, recordingPath);

  const manifest = {
    createdAt: new Date().toISOString(),
    evidence,
    boards: [wave3Board, geographyBoard, destinationDiningBoard],
    recording: recordingPath,
  };
  await writeFile(resolve(root, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(JSON.stringify(manifest, null, 2));
} finally {
  await browser.close();
}
