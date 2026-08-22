import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase3-owner-review");
const captures = [
  { name: "wide-home", route: "/", width: 1440, height: 900 },
  { name: "wide-stays", route: "/stays", width: 1440, height: 900 },
  { name: "wide-dining", route: "/dining", width: 1440, height: 900 },
  { name: "wide-wellness", route: "/wellness", width: 1440, height: 900 },
  { name: "wide-experiences", route: "/experiences", width: 1440, height: 900 },
  { name: "wide-destination", route: "/destination", width: 1440, height: 900 },
  { name: "wide-about", route: "/about", width: 1440, height: 900 },
  { name: "wide-plan-your-stay", route: "/plan-your-stay", width: 1440, height: 900 },
  { name: "narrow-home", route: "/", width: 390, height: 844 },
  { name: "narrow-destination", route: "/destination", width: 390, height: 844 },
  { name: "narrow-plan-your-stay", route: "/plan-your-stay", width: 390, height: 844 },
];

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch();
try {
  for (const capture of captures) {
    const page = await browser.newPage({ viewport: { width: capture.width, height: capture.height } });
    await page.goto(`${baseURL}${capture.route}`, { waitUntil: "networkidle" });
    const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let position = capture.height; position < pageHeight; position += Math.max(480, capture.height - 120)) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), position);
      await page.waitForTimeout(35);
    }
    await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({ path: resolve(outputDirectory, `${capture.name}.png`), fullPage: true });
    await page.close();
  }
} finally {
  await browser.close();
}
