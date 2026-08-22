import { chromium } from "@playwright/test";
import { mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const outputDirectory = resolve("artifacts/phase6-owner-review");
const temporaryDirectory = resolve(outputDirectory, ".video-temp");
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";

await mkdir(temporaryDirectory, { recursive: true });
const browser = await chromium.launch();

async function record(name, viewport, reducedMotion, run) {
  const context = await browser.newContext({
    viewport,
    reducedMotion,
    recordVideo: { dir: temporaryDirectory, size: viewport },
  });
  const page = await context.newPage();
  const video = page.video();
  try {
    await run(page);
  } finally {
    await context.close();
  }
  await video?.saveAs(resolve(outputDirectory, `${name}.webm`));
}

try {
  await record("phase6-desktop-normal", { width: 1280, height: 720 }, "no-preference", async (page) => {
    await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await page.getByRole("heading", { name: "Shade first. The horizon later." }).scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.goto(`${baseURL}/experiences`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await page.getByRole("heading", { name: "Choose a way to spend the day—or leave it open." }).scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.goto(`${baseURL}/stays?${canonicalQuery}`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
    await page.getByLabel("San Vicente pickup", { exact: false }).check();
    await page.waitForTimeout(500);
  });

  await record("phase6-mobile-normal", { width: 390, height: 844 }, "no-preference", async (page) => {
    await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    const menu = page.locator("details").filter({ has: page.getByText("Menu", { exact: true }) });
    await menu.locator("summary").click();
    await page.waitForTimeout(350);
    await menu.locator("summary").click();
    await page.getByRole("heading", { name: "Shade first. The horizon later." }).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.goto(`${baseURL}/stays?${canonicalQuery}`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
    await page.getByLabel("Advance Purchase", { exact: false }).check();
    await page.waitForTimeout(500);
  });

  await record("phase6-reduced-motion", { width: 1280, height: 720 }, "reduce", async (page) => {
    await page.goto(`${baseURL}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    await page.getByRole("heading", { name: "Shade first. The horizon later." }).scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.goto(`${baseURL}/experiences`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
  });
} finally {
  await browser.close();
}

await rm(temporaryDirectory, { recursive: true, force: true });

console.log(`Captured Phase 6 motion evidence in ${outputDirectory}`);
