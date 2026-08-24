import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase10d-wave2-baseline");
const screenshotDirectory = resolve(outputDirectory, "screenshots");
const routes = [
  { name: "grove-pavilion", route: "/stays/grove-pavilion" },
  { name: "pool-villa", route: "/stays/pool-villa" },
  { name: "family-pool-villa", route: "/stays/family-pool-villa" },
  { name: "dalisara-house", route: "/stays/dalisara-house" },
];
const viewport = { width: 1440, height: 900 };

await mkdir(screenshotDirectory, { recursive: true });

const browser = await chromium.launch();
const manifest = [];

try {
  for (const route of routes) {
    const context = await browser.newContext({ viewport, reducedMotion: "no-preference" });
    const page = await context.newPage();
    await page.goto(`${baseURL}${route.route}`, { waitUntil: "networkidle" });
    await page.waitForFunction(
      () => Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0),
      null,
      { timeout: 10_000 },
    );
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(180);

    const path = resolve(screenshotDirectory, `${route.name}-desktop-1440x900.png`);
    await page.screenshot({ path });
    manifest.push({ kind: "first-viewport", ...route, viewport, path });
    await context.close();
  }
} finally {
  await browser.close();
}

await writeFile(
  resolve(outputDirectory, "capture-manifest.json"),
  `${JSON.stringify({ createdAt: new Date().toISOString(), source: "Wave 1 checkpoint", manifest }, null, 2)}\n`,
);

console.log(JSON.stringify({ artifacts: manifest }, null, 2));
