import { chromium } from "@playwright/test";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase10d-wave1-shore-final");
const videoDirectory = resolve(outputDirectory, ".video-temp");
const route = `${baseURL}/stays/shore-pavilion`;

await mkdir(outputDirectory, { recursive: true });
await mkdir(videoDirectory, { recursive: true });

const browser = await chromium.launch();
const manifest = [];

async function settle(page) {
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() => {
    const openingImage = document.querySelector("[data-shore-opening] [data-media-id='DAL-P3-010'] img");
    return openingImage instanceof HTMLImageElement && openingImage.complete && openingImage.naturalWidth > 0;
  }, null, { timeout: 10_000 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(250);
}

try {
  for (const viewport of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
  ]) {
    const context = await browser.newContext({ viewport, reducedMotion: "no-preference" });
    const page = await context.newPage();
    await page.goto(route);
    await settle(page);
    const path = resolve(outputDirectory, `shore-first-viewport-${viewport.name}-${viewport.width}x${viewport.height}.png`);
    await page.screenshot({ path });
    manifest.push({ kind: "screenshot", route: "/stays/shore-pavilion", viewport, path });
    await context.close();
  }

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "no-preference",
    recordVideo: { dir: videoDirectory, size: { width: 1440, height: 900 } },
  });
  const page = await context.newPage();
  const video = page.video();
  await page.goto(route);
  await settle(page);
  await page.waitForTimeout(3_200);

  for (let step = 0; step < 12; step += 1) {
    await page.mouse.wheel(0, 620);
    await page.waitForTimeout(700);
    const horizonPosition = await page.locator("#shore-horizon").evaluate((element) => element.getBoundingClientRect().top);
    if (horizonPosition <= 120) break;
  }
  await page.waitForTimeout(2_800);
  await context.close();

  const videoPath = resolve(outputDirectory, "shore-normal-speed-1440x900.webm");
  await video?.saveAs(videoPath);
  manifest.push({
    kind: "video",
    route: "/stays/shore-pavilion",
    viewport: { width: 1440, height: 900 },
    sequence: "opening hold, normal scroll through threshold and water, horizon hold",
    path: videoPath,
  });

  const assertionContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const assertionPage = await assertionContext.newPage();
  await assertionPage.goto(route);
  const bodyText = await assertionPage.locator("body").innerText();
  const assetMetaAbsent = !/Image sequence note|matched approach-to-horizon sequence/i.test(bodyText);
  await assertionContext.close();
  if (!assetMetaAbsent) throw new Error("Visitor-facing Shore asset-development commentary remains rendered.");

  await writeFile(
    resolve(outputDirectory, "capture-manifest.json"),
    `${JSON.stringify({ createdAt: new Date().toISOString(), assetMetaAbsent, manifest }, null, 2)}\n`,
  );
  console.log(JSON.stringify({ assetMetaAbsent, artifacts: manifest }, null, 2));
} finally {
  await browser.close();
  await rm(videoDirectory, { recursive: true, force: true });
}
