import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const mode = process.env.DALISARA_WAVE5_MODE === "baseline" ? "baseline" : "final";
const recordJourney = mode === "final" && process.env.DALISARA_WAVE5_RECORD === "1";
const root = resolve(mode === "baseline" ? "artifacts/phase10d-wave5-baseline" : "artifacts/phase10d-wave5-owner-review");
const screenshotDirectory = resolve(root, "screenshots");
const boardDirectory = resolve(root, "boards");
const recordingDirectory = resolve(root, "recording");
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const canonicalSearch = `/stays?${canonicalQuery}`;

await Promise.all([screenshotDirectory, boardDirectory, recordingDirectory].map((directory) => mkdir(directory, { recursive: true })));
const browser = await chromium.launch();

async function prepare(page) {
  await page.locator("img").evaluateAll((images) => { for (const image of images) image.loading = "eager"; });
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
  await page.addStyleTag({ content: 'a[href="#main-content"] { visibility: hidden !important; }' });
  await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); });
  await page.waitForTimeout(180);
}

async function frame(page, locator, fileName, focusLocator) {
  await prepare(page);
  await locator.evaluate((element) => {
    const top = element.getBoundingClientRect().top + scrollY - 92;
    scrollTo({ top: Math.max(0, top), behavior: "instant" });
  });
  await page.waitForTimeout(120);
  if (focusLocator) await focusLocator.focus();
  const path = resolve(screenshotDirectory, fileName);
  await page.screenshot({ path });
  return path;
}

async function captureFlow(viewport, label) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const paths = [];

  await page.goto(`${baseURL}/stays`, { waitUntil: "networkidle" });
  paths.push(await frame(page, page.getByRole("heading", { name: "Find the shape of your stay." }), `${label}-01-availability-${viewport.width}x${viewport.height}.png`));

  await page.goto(`${baseURL}${canonicalSearch}`, { waitUntil: "networkidle" });
  const shoreButton = page.getByRole("button", { name: "Select Shore Pavilion" });
  paths.push(await frame(page, page.getByRole("heading", { name: "5 accommodation types available" }), `${label}-02-selection-${viewport.width}x${viewport.height}.png`, shoreButton));
  await shoreButton.click();
  const configureHeading = page.getByRole("heading", { name: "Set the terms of this stay." });
  await configureHeading.waitFor();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  paths.push(await frame(page, viewport.width <= 640 ? configureHeading : page.getByRole("navigation", { name: "Stay-planning progress" }), `${label}-03-configuration-${viewport.width}x${viewport.height}.png`));

  await page.getByRole("button", { name: "Continue to guest details" }).click();
  const guestHeading = page.getByRole("heading", { name: "Who is leading the stay?" });
  await guestHeading.waitFor();
  paths.push(await frame(page, viewport.width <= 640 ? guestHeading : page.getByRole("navigation", { name: "Stay-planning progress" }), `${label}-04-guest-details-${viewport.width}x${viewport.height}.png`));

  await page.getByLabel("Lead guest full name Required").fill("Synthetic Wave Five Guest");
  await page.getByLabel("Email Required").fill("wave5.synthetic@example.invalid");
  await page.getByRole("button", { name: "Review this stay" }).click();
  const reviewHeading = page.getByRole("heading", { name: "One clear view before simulation." });
  await reviewHeading.waitFor();
  paths.push(await frame(page, viewport.width <= 640 ? reviewHeading : page.getByRole("navigation", { name: "Stay-planning progress" }), `${label}-05-review-${viewport.width}x${viewport.height}.png`));

  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  const confirmationHeading = page.getByRole("heading", { name: "The stay has been shaped—not reserved." });
  await confirmationHeading.waitFor();
  paths.push(await frame(page, viewport.width <= 640 ? confirmationHeading : page.getByRole("navigation", { name: "Stay-planning progress" }), `${label}-06-confirmation-${viewport.width}x${viewport.height}.png`));

  await context.close();
  return paths;
}

async function captureDetails() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const paths = {};

  await page.goto(`${baseURL}${canonicalSearch}`, { waitUntil: "networkidle" });
  paths.selection = await frame(page, page.getByRole("heading", { name: "5 accommodation types available" }), "detail-selection-price-1440x900.png", page.getByRole("button", { name: "Select Shore Pavilion" }));
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  paths.configuration = await frame(page, page.getByRole("heading", { name: "Set the terms of this stay." }), "detail-configuration-running-total-1440x900.png", page.getByLabel("Puerto Princesa private transfer", { exact: false }));
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  paths.guestNormal = await frame(page, page.getByRole("heading", { name: "Who is leading the stay?" }), "detail-guest-normal-1440x900.png", page.getByLabel("Lead guest full name Required"));
  await page.getByLabel("Lead guest full name Required").fill("Synthetic Wave Five Guest");
  await page.getByLabel("Email Required").fill("not-an-email");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await page.getByRole("main").getByRole("alert").waitFor();
  paths.guestError = await frame(page, page.getByRole("heading", { name: "Who is leading the stay?" }), "detail-guest-validation-1440x900.png", page.getByLabel("Email Required"));
  await page.getByLabel("Email Required").fill("wave5.synthetic@example.invalid");
  paths.guestCorrected = await frame(page, page.getByRole("heading", { name: "Who is leading the stay?" }), "detail-guest-corrected-1440x900.png", page.getByLabel("Email Required"));
  await page.getByRole("button", { name: "Review this stay" }).click();
  paths.review = await frame(page, page.getByRole("heading", { name: "One clear view before simulation." }), "detail-review-boundary-1440x900.png", page.getByRole("button", { name: "Complete simulated booking" }));
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  paths.confirmation = await frame(page, page.getByRole("heading", { name: "The stay has been shaped—not reserved." }), "detail-confirmation-truth-1440x900.png");

  await page.goto(`${baseURL}/stays?checkIn=2026-12-19&checkOut=2026-12-22&adults=2&children=0&infants=0`, { waitUntil: "networkidle" });
  paths.minimumStay = await frame(page, page.getByText("Any stay containing a Festive night requires at least five nights."), "edge-minimum-stay-1440x900.png");
  await page.goto(`${baseURL}/stays?checkIn=2026-09-01&checkOut=2026-09-04&adults=2&children=0&infants=0`, { waitUntil: "networkidle" });
  paths.noAvailability = await frame(page, page.getByRole("heading", { name: "No accommodation types are available for these dates." }), "edge-no-availability-1440x900.png");
  await page.goto(`${baseURL}/plan-your-stay?${canonicalQuery}`, { waitUntil: "networkidle" });
  paths.invalidLaterStep = await frame(page, page.getByRole("heading", { name: "Choose an accommodation before configuration." }), "edge-invalid-later-step-1440x900.png");

  await context.close();
  return paths;
}

async function createBoard(title, entries, path) {
  const cards = [];
  for (const [label, imagePath] of entries) {
    const source = await readFile(imagePath, "base64");
    cards.push(`<figure><img src="data:image/png;base64,${source}" alt=""><figcaption>${label}</figcaption></figure>`);
  }
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.setContent(`<!doctype html><html><style>
    *{box-sizing:border-box} body{margin:0;padding:48px;background:#17342d;color:#fffdf8;font-family:Arial,sans-serif} h1{margin:0 0 32px;font-size:28px;letter-spacing:-.03em} main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px} figure{margin:0;padding:12px;background:#fffdf8;color:#17342d} img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top} figcaption{padding:10px 2px 2px;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
  </style><body><h1>${title}</h1><main>${cards.join("")}</main></body></html>`);
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
  await page.screenshot({ path, fullPage: true });
  await context.close();
}

async function captureAccessibilitySummary() {
  const results = [];
  for (const viewport of [{ label: "desktop", width: 1440, height: 900 }, { label: "mobile", width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${baseURL}${canonicalSearch}`, { waitUntil: "networkidle" });
    for (const state of ["selection", "configuration", "guest-details", "guest-errors", "review", "confirmation"]) {
      if (state === "configuration") await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
      if (state === "guest-details") await page.getByRole("button", { name: "Continue to guest details" }).click();
      if (state === "guest-errors") await page.getByRole("button", { name: "Review this stay" }).click();
      if (state === "review") {
        await page.getByLabel("Lead guest full name Required").fill("Synthetic Accessibility Guest");
        await page.getByLabel("Email Required").fill("wave5.accessibility@example.invalid");
        await page.getByRole("button", { name: "Review this stay" }).click();
      }
      if (state === "confirmation") await page.getByRole("button", { name: "Complete simulated booking" }).click();
      const axe = await new AxeBuilder({ page }).analyze();
      results.push({
        viewport: viewport.label,
        state,
        seriousOrCritical: axe.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? "")).map((violation) => violation.id),
        horizontalOverflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1),
        reducedMotion: await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches),
      });
    }
    await context.close();
  }
  const report = { methodology: "Automated axe serious/critical scan plus overflow and reduced-motion checks in Chromium.", results, allChecksPass: results.every((item) => item.seriousOrCritical.length === 0 && !item.horizontalOverflow && item.reducedMotion) };
  await writeFile(resolve(root, "accessibility-summary.json"), `${JSON.stringify(report, null, 2)}\n`);
  return report;
}

async function recordContinuousJourney() {
  const temporaryDirectory = resolve(recordingDirectory, ".capture");
  await mkdir(temporaryDirectory, { recursive: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: temporaryDirectory, size: { width: 1440, height: 900 } } });
  const page = await context.newPage();
  const video = page.video();
  const startedAt = Date.now();
  await page.goto(`${baseURL}/stays`, { waitUntil: "networkidle" });
  await prepare(page);
  await page.getByRole("heading", { name: "Find the shape of your stay." }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(7_000);
  await page.getByLabel("Check-in").fill("2026-10-12");
  await page.getByLabel("Check-out").fill("2026-10-16");
  await page.waitForTimeout(2_000);
  await page.getByRole("button", { name: "Search stays" }).click();
  await page.getByRole("heading", { name: "5 accommodation types available" }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(10_000);
  const shoreButton = page.getByRole("button", { name: "Select Shore Pavilion" });
  await shoreButton.scrollIntoViewIfNeeded();
  await shoreButton.focus();
  await page.waitForTimeout(8_000);
  await shoreButton.click();
  await page.getByRole("heading", { name: "Set the terms of this stay." }).waitFor();
  await page.getByRole("navigation", { name: "Stay-planning progress" }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(8_000);
  const transfer = page.getByLabel("Puerto Princesa private transfer", { exact: false });
  await transfer.scrollIntoViewIfNeeded();
  await transfer.check();
  await page.waitForTimeout(10_000);
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await page.getByRole("heading", { name: "Who is leading the stay?" }).waitFor();
  await page.waitForTimeout(7_000);
  await page.getByLabel("Lead guest full name Required").pressSequentially("Synthetic Wave Five Guest", { delay: 65 });
  await page.getByLabel("Email Required").pressSequentially("wave5.synthetic@example.invalid", { delay: 45 });
  await page.waitForTimeout(5_000);
  await page.getByRole("button", { name: "Review this stay" }).click();
  await page.getByRole("heading", { name: "One clear view before simulation." }).waitFor();
  await page.waitForTimeout(10_000);
  const boundary = page.getByText("Completing this step creates only an ephemeral local reference.");
  await boundary.scrollIntoViewIfNeeded();
  await page.waitForTimeout(8_000);
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await page.getByRole("heading", { name: "The stay has been shaped—not reserved." }).waitFor();
  await page.waitForTimeout(11_000);
  const elapsedSeconds = Number(((Date.now() - startedAt) / 1_000).toFixed(1));
  await context.close();
  if (!video) throw new Error("Wave 5 recording was not created");
  const outputPath = resolve(recordingDirectory, "wave5-continuous-booking-journey-1440x900.webm");
  await rename(await video.path(), outputPath);
  await rm(temporaryDirectory, { recursive: true, force: true });
  const manifest = { path: outputPath, measuredWallClockSeconds: elapsedSeconds, viewport: { width: 1440, height: 900 }, syntheticGuest: true, steps: ["Availability", "Selection", "Configuration", "Guest Details", "Review", "Simulation boundary", "Confirmation"] };
  await writeFile(resolve(recordingDirectory, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  return manifest;
}

try {
  const desktop = await captureFlow({ width: 1440, height: 900 }, mode);
  const mobile = await captureFlow({ width: 390, height: 844 }, mode);
  const labels = ["Availability", "Selection", "Configuration", "Guest Details", "Review", "Confirmation"];
  await createBoard(mode === "baseline" ? "Pre-Wave 5 booking baseline" : "Wave 5 final desktop flow", labels.map((label, index) => [label, desktop[index]]), resolve(boardDirectory, mode === "baseline" ? "pre-wave5-baseline-board.png" : "final-desktop-flow-board.png"));
  if (mode === "baseline") await createBoard("Pre-Wave 5 mobile booking baseline", labels.map((label, index) => [label, mobile[index]]), resolve(boardDirectory, "pre-wave5-mobile-baseline-board.png"));
  if (mode === "final") {
    await createBoard("Wave 5 final mobile flow", labels.map((label, index) => [label, mobile[index]]), resolve(boardDirectory, "final-mobile-flow-board.png"));
    const details = await captureDetails();
    await createBoard("Decision density", [["Availability and comparison", details.selection], ["Configuration and running total", details.configuration], ["Review total and policy", details.review]], resolve(boardDirectory, "decision-density-board.png"));
    await createBoard("Form accessibility", [["Guest Details normal", details.guestNormal], ["Validation error", details.guestError], ["Corrected valid state", details.guestCorrected]], resolve(boardDirectory, "form-accessibility-board.png"));
    await createBoard("Confirmation truth", [["Consequential boundary", details.review], ["Simulated confirmation", details.confirmation]], resolve(boardDirectory, "confirmation-truth-board.png"));
    await createBoard("Booking edge states", [["Festive minimum stay", details.minimumStay], ["No simulated availability", details.noAvailability], ["Invalid later-step recovery", details.invalidLaterStep]], resolve(boardDirectory, "edge-state-board.png"));
    await captureAccessibilitySummary();
    if (recordJourney) await recordContinuousJourney();
  }
} finally {
  await browser.close();
}

console.log(`Captured ${mode} Wave 5 evidence in ${root}`);
