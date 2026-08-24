import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase10d-wave2-final-anti-template");
const frozenDirectory = resolve("artifacts/phase10d-wave2-owner-review/screenshots");
const temporaryDirectory = await mkdtemp(join(tmpdir(), "dalisara-wave2-final-"));
const routes = [
  { name: "Grove Pavilion", slug: "grove-pavilion" },
  { name: "Pool Villa", slug: "pool-villa" },
  { name: "Family Pool Villa", slug: "family-pool-villa" },
  { name: "Dalisara House", slug: "dalisara-house" },
];
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

await mkdir(outputDirectory, { recursive: true });

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

async function pixelSha256(path) {
  const bitmapPath = resolve(temporaryDirectory, `${sha256(Buffer.from(path))}.bmp`);
  execFileSync("sips", ["-s", "format", "bmp", path, "--out", bitmapPath], { stdio: "ignore" });
  const bitmap = await readFile(bitmapPath);
  const pixelOffset = bitmap.readUInt32LE(10);
  return sha256(bitmap.subarray(pixelOffset));
}

async function waitForVisibleImages(page) {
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

async function openRoute(browser, route, viewport) {
  const context = await browser.newContext({ viewport, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await page.goto(`${baseURL}/stays/${route.slug}`, { waitUntil: "networkidle" });
  return { context, page };
}

async function verifyOpening(browser, route, viewportName) {
  const viewport = viewports[viewportName];
  const { context, page } = await openRoute(browser, route, viewport);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await waitForVisibleImages(page);
  await page.waitForTimeout(900);
  const currentPath = resolve(temporaryDirectory, `${route.slug}-${viewportName}.png`);
  await page.screenshot({ path: currentPath });
  await context.close();

  const frozenPath = resolve(
    frozenDirectory,
    `${route.slug}-${viewportName}-opening-${viewport.width}x${viewport.height}.png`,
  );
  const [currentPixelHash, frozenPixelHash, frozen] = await Promise.all([
    pixelSha256(currentPath),
    pixelSha256(frozenPath),
    readFile(frozenPath),
  ]);
  if (currentPixelHash !== frozenPixelHash) {
    throw new Error(`${route.name} ${viewportName} opening pixels changed: ${currentPixelHash} != ${frozenPixelHash}`);
  }
  return {
    route: route.name,
    viewport: viewportName,
    frozenPngSha256: sha256(frozen),
    pixelSha256: currentPixelHash,
  };
}

async function captureProgression(browser, route) {
  const { context, page } = await openRoute(browser, route, viewports.mobile);
  const storyTop = await page.locator("[data-accommodation-story]").evaluate(
    (element) => element.getBoundingClientRect().top + window.scrollY,
  );
  await page.evaluate((top) => window.scrollTo({ top: Math.max(0, top - 78), behavior: "instant" }), storyTop);
  await waitForVisibleImages(page);
  await page.waitForTimeout(900);
  const path = resolve(outputDirectory, `${route.slug}-mobile-progression-390x844.png`);
  await page.screenshot({ path });
  await context.close();
  return { name: route.name, path };
}

async function createBoard(browser, captures) {
  const context = await browser.newContext({ viewport: { width: 1780, height: 1040 } });
  const page = await context.newPage();
  const cards = await Promise.all(captures.map(async (capture) => {
    const source = await readFile(capture.path);
    return `<figure><img src="data:image/png;base64,${source.toString("base64")}" alt=""><figcaption>${capture.name}</figcaption></figure>`;
  }));
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box}body{margin:0;padding:34px;background:#17342d;color:#fffdf8;font-family:Arial,sans-serif}
    h1{margin:0 0 24px;font:400 34px Georgia,serif}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
    figure{margin:0;background:#fffdf8;border:1px solid #708078}img{display:block;width:100%;aspect-ratio:390/844;object-fit:cover;object-position:top}
    figcaption{padding:12px;color:#17342d;font-weight:700;font-size:15px}
  </style></head><body><h1>Wave 2 mobile accommodation identity</h1><div class="grid">${cards.join("")}</div></body></html>`);
  const path = resolve(outputDirectory, "accommodation-identity-mobile-comparison.png");
  await page.screenshot({ path, fullPage: true });
  await context.close();
  return path;
}

const browser = await chromium.launch();
try {
  const openingChecks = [];
  for (const route of routes) {
    openingChecks.push(await verifyOpening(browser, route, "desktop"));
    openingChecks.push(await verifyOpening(browser, route, "mobile"));
  }
  const captures = [];
  for (const route of routes) captures.push(await captureProgression(browser, route));
  const board = await createBoard(browser, captures);
  console.log(JSON.stringify({ openingChecks, captures, board }, null, 2));
} finally {
  await browser.close();
  await rm(temporaryDirectory, { recursive: true, force: true });
}
