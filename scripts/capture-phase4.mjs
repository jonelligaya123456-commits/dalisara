import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase4-owner-review");
const captures = [
  ["home-1440x900", "/", 1440, 900], ["home-768x1024", "/", 768, 1024], ["home-390x844", "/", 390, 844], ["home-360x800", "/", 360, 800],
  ["stays-1440x900", "/stays", 1440, 900], ["stays-768x1024", "/stays", 768, 1024], ["stays-390x844", "/stays", 390, 844], ["stays-360x800", "/stays", 360, 800],
  ["shore-pavilion-1440x900", "/stays/shore-pavilion", 1440, 900], ["shore-pavilion-768x1024", "/stays/shore-pavilion", 768, 1024], ["shore-pavilion-390x844", "/stays/shore-pavilion", 390, 844],
  ["dining-1440x900", "/dining", 1440, 900], ["dining-390x844", "/dining", 390, 844],
  ["wellness-1440x900", "/wellness", 1440, 900], ["wellness-390x844", "/wellness", 390, 844],
  ["experiences-1440x900", "/experiences", 1440, 900], ["experiences-390x844", "/experiences", 390, 844],
  ["destination-1440x900", "/destination", 1440, 900], ["destination-768x1024", "/destination", 768, 1024], ["destination-390x844", "/destination", 390, 844],
  ["about-1440x900", "/about", 1440, 900], ["about-390x844", "/about", 390, 844],
  ["getting-here-390x844", "/getting-here", 390, 844], ["accessibility-390x844", "/accessibility", 390, 844],
  ["plan-1440x900", "/plan-your-stay", 1440, 900], ["plan-768x1024", "/plan-your-stay", 768, 1024], ["plan-390x844", "/plan-your-stay", 390, 844], ["plan-360x800", "/plan-your-stay", 360, 800],
  ["navigation-wide", "/", 1440, 900], ["navigation-mobile-closed", "/", 390, 844],
];

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [name, route, width, height] of captures) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    await page.goto(`${baseURL}${route}`, { waitUntil: "networkidle" });
    await page.evaluate(() => { history.scrollRestoration = "manual"; });
    if (!name.startsWith("navigation-")) {
      await page.locator("img").evaluateAll((images) => {
        for (const image of images) image.loading = "eager";
      });
      await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForFunction(() => window.scrollY === 0);
    await page.waitForTimeout(100);
    await page.screenshot({ path: resolve(outputDirectory, `${name}.png`), fullPage: !name.startsWith("navigation-") });
    await context.close();
  }

  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await page.evaluate(() => { history.scrollRestoration = "manual"; window.scrollTo(0, 0); });
  await page.locator("details summary").focus();
  await page.keyboard.press("Enter");
  await page.screenshot({ path: resolve(outputDirectory, "navigation-mobile-open.png"), fullPage: false });
  await context.close();
} finally {
  await browser.close();
}
