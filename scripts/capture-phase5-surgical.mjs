import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase5-owner-review");
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch();

async function capture(page, name) {
  await page.locator("img").evaluateAll((images) => { for (const image of images) image.loading = "eager"; });
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
  await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); });
  await page.locator('a[href="#main-content"]').evaluate((link) => { link.style.visibility = "hidden"; });
  await page.screenshot({ path: resolve(outputDirectory, `${name}.png`), fullPage: true });
}

try {
  for (const { label, viewport, configure, review, confirmation } of [
    { label: "desktop", viewport: { width: 1440, height: 900 }, configure: true, review: true, confirmation: true },
    { label: "tablet", viewport: { width: 768, height: 1024 }, configure: false, review: true, confirmation: false },
    { label: "mobile", viewport: { width: 390, height: 844 }, configure: true, review: true, confirmation: true },
  ]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.goto(`${baseURL}/stays?${canonicalQuery}`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
    await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
    if (configure) await capture(page, `final-correction-${label}-configure-transfer`);
    await page.getByRole("button", { name: "Continue to guest details" }).click();
    await page.getByLabel("Lead guest full name Required").fill("Owner Review Guest");
    await page.getByLabel("Email Required").fill("owner-review@example.invalid");
    await page.getByRole("button", { name: "Review this stay" }).click();
    if (review) await capture(page, `final-correction-${label}-review-transfer`);
    if (confirmation) {
      await page.getByRole("button", { name: "Complete simulated booking" }).click();
      await capture(page, `final-correction-${label}-confirmation-transfer`);
    }
    await context.close();
  }

  for (const { label, viewport } of [
    { label: "desktop", viewport: { width: 1440, height: 900 } },
    { label: "mobile", viewport: { width: 390, height: 844 } },
  ]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.goto(`${baseURL}/about`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "Nine zones, from inland arrival to the western shore." }).scrollIntoViewIfNeeded();
    await capture(page, `final-correction-${label}-property-map`);
    await context.close();
  }
} finally {
  await browser.close();
}

console.log(`Captured focused Phase 5 final-correction owner-review candidates in ${outputDirectory}`);
