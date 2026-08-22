import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase5-owner-review");
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const noResultsQuery = "checkIn=2026-09-01&checkOut=2026-09-04&adults=2&children=0&infants=0";
const festiveQuery = "checkIn=2026-12-20&checkOut=2026-12-23&adults=2&children=0&infants=0";
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch();

async function capture(page, name) {
  await page.locator("img").evaluateAll((images) => {
    for (const image of images) image.loading = "eager";
  });
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  });
  await page.screenshot({ path: resolve(outputDirectory, `${name}.png`), fullPage: true });
}

async function beginJourney(page) {
  await page.goto(`${baseURL}/stays?${canonicalQuery}`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await page.getByRole("heading", { name: "Set the terms of this stay." }).waitFor();
}

try {
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();

    await page.goto(`${baseURL}/stays`, { waitUntil: "networkidle" });
    await capture(page, `${viewport.name}-01-search`);

    await page.goto(`${baseURL}/stays?${canonicalQuery}`, { waitUntil: "networkidle" });
    await capture(page, `${viewport.name}-02-results`);

    if (viewport.name !== "tablet") {
      await page.goto(`${baseURL}/stays?${noResultsQuery}`, { waitUntil: "networkidle" });
      await capture(page, `${viewport.name}-03-no-results`);
    }
    if (viewport.name === "mobile") {
      await page.goto(`${baseURL}/stays?${festiveQuery}`, { waitUntil: "networkidle" });
      await capture(page, `${viewport.name}-04-minimum-stay-error`);
    }

    await beginJourney(page);
    await capture(page, `${viewport.name}-05-configure`);

    await page.getByRole("button", { name: "Continue to guest details" }).click();
    await capture(page, `${viewport.name}-06-guest-details`);

    await page.getByLabel("Lead guest full name Required").fill("Test Guest");
    await page.getByLabel("Email Required").fill("not-an-email");
    await page.getByRole("button", { name: "Review this stay" }).click();
    await page.getByRole("main").getByRole("alert").waitFor();
    await capture(page, `${viewport.name}-07-validation-error`);

    await page.getByLabel("Email Required").fill("test.guest@example.invalid");
    await page.getByRole("button", { name: "Review this stay" }).click();
    await page.getByRole("heading", { name: "One clear view before simulation." }).waitFor();
    await capture(page, `${viewport.name}-08-review`);

    if (viewport.name !== "tablet") {
      await page.getByRole("button", { name: "Complete simulated booking" }).click();
      await page.getByRole("heading", { name: "The stay has been shaped—not reserved." }).waitFor();
      await capture(page, `${viewport.name}-09-confirmation`);
    }

    await context.close();
  }
} finally {
  await browser.close();
}

console.log(`Captured Phase 5 owner-review candidates in ${outputDirectory}`);
