import { chromium } from "@playwright/test";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase10d-wave1-owner-review");
const screenshotDirectory = resolve(outputDirectory, "screenshots");
const videoDirectory = resolve(outputDirectory, ".video-temp");
const routes = [
  { name: "home", route: "/" },
  { name: "stays", route: "/stays" },
  { name: "experiences", route: "/experiences" },
  { name: "shore-pavilion", route: "/stays/shore-pavilion" },
];
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

await mkdir(screenshotDirectory, { recursive: true });
await mkdir(videoDirectory, { recursive: true });
const browser = await chromium.launch();
const manifest = [];

async function settle(page) {
  await page.waitForLoadState("networkidle");
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const viewportHeight = await page.evaluate(() => window.innerHeight);
  for (let position = viewportHeight; position < pageHeight; position += Math.max(520, viewportHeight - 120)) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), position);
    await page.waitForTimeout(45);
  }
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete), null, { timeout: 10_000 }).catch(() => undefined);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(180);
}

try {
  for (const viewport of viewports) {
    for (const route of routes) {
      const context = await browser.newContext({ viewport, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${baseURL}${route.route}`);
      await settle(page);
      const path = resolve(screenshotDirectory, `${route.name}-${viewport.name}-${viewport.width}x${viewport.height}.png`);
      await page.screenshot({ path, fullPage: route.route !== "/" });
      manifest.push({ kind: "screenshot", route: route.route, viewport, motion: "full", path });

      if (route.route === "/") {
        const run = page.locator("[data-enhanced][data-renderer-state]");
        await run.scrollIntoViewIfNeeded();
        await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.25));
        await page.waitForTimeout(500);
        const signaturePath = resolve(screenshotDirectory, `home-signature-${viewport.name}-${viewport.width}x${viewport.height}.png`);
        await page.screenshot({ path: signaturePath });
        manifest.push({ kind: "screenshot", route: "/#home-signature", viewport, motion: "full", path: signaturePath });
      }
      await context.close();
    }
  }

  for (const viewport of [viewports[0], viewports[2]]) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(`${baseURL}/`);
    await settle(page);
    await page.locator("[data-enhanced][data-renderer-state]").scrollIntoViewIfNeeded();
    const path = resolve(screenshotDirectory, `home-reduced-${viewport.name}-${viewport.width}x${viewport.height}.png`);
    await page.screenshot({ path });
    manifest.push({ kind: "screenshot", route: "/#home-signature", viewport, motion: "reduced", path });
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: viewports[2], reducedMotion: "no-preference" });
    const page = await context.newPage();
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (contextId, ...args) {
        if (contextId === "webgl2") return null;
        return original.call(this, contextId, ...args);
      };
    });
    await page.goto(`${baseURL}/`);
    await page.locator("[data-enhanced][data-renderer-state]").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.25));
    await page.locator("[data-enhanced][data-renderer-state]").waitFor({ state: "visible" });
    await page.waitForTimeout(400);
    const path = resolve(screenshotDirectory, "home-webgl-fallback-desktop-1440x900.png");
    await page.screenshot({ path });
    manifest.push({ kind: "screenshot", route: "/#home-signature", viewport: viewports[2], renderer: "fallback", path });
    await context.close();
  }

  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "no-preference",
      recordVideo: { dir: videoDirectory, size: { width: 1440, height: 900 } },
    });
    const page = await context.newPage();
    const video = page.video();
    await page.goto(`${baseURL}/`);
    await settle(page);
    await page.locator("[data-enhanced][data-renderer-state]").scrollIntoViewIfNeeded();
    for (let index = 0; index < 8; index += 1) {
      await page.mouse.wheel(0, 430);
      await page.waitForTimeout(180);
    }
    await page.goto(`${baseURL}/stays`);
    await settle(page);
    await page.mouse.wheel(0, 720);
    await page.waitForTimeout(500);
    await page.goto(`${baseURL}/experiences`);
    await settle(page);
    await page.mouse.wheel(0, 820);
    await page.waitForTimeout(500);
    await page.goto(`${baseURL}/stays/shore-pavilion`);
    await settle(page);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(500);
    await context.close();
    const path = resolve(outputDirectory, "wave1-desktop-normal.webm");
    await video?.saveAs(path);
    manifest.push({ kind: "video", routes: routes.map((route) => route.route), viewport: { width: 1440, height: 900 }, path });
  }
} finally {
  await browser.close();
  await rm(videoDirectory, { recursive: true, force: true });
}

await writeFile(resolve(outputDirectory, "capture-manifest.json"), `${JSON.stringify({ createdAt: new Date().toISOString(), manifest }, null, 2)}\n`);
console.log(`Captured ${manifest.length} Wave 1 owner-review artifacts in ${outputDirectory}`);
