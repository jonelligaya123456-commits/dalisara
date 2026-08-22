import { expect, test, type Page } from "@playwright/test";

test.skip(process.platform !== "darwin", "Approved visual baselines use the macOS Chromium reference environment.");

const query = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";

async function stable(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => document.fonts.ready);
  for (const image of await page.locator("img").all()) await image.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0));
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(100);
}

async function booking(page: Page, state: "configure" | "errors" | "review" | "confirmation") {
  await page.goto(`/stays?${query}`);
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  if (state === "configure") return;
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  if (state === "errors") {
    await page.getByRole("button", { name: "Review this stay" }).click();
    return;
  }
  await page.getByLabel("Lead guest full name Required").fill("Visual Regression Guest");
  await page.getByLabel("Email Required").fill("visual@example.test");
  await page.getByRole("button", { name: "Review this stay" }).click();
  if (state === "confirmation") await page.getByRole("button", { name: "Complete simulated booking" }).click();
}

test("deterministic final visual baselines", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Final visual baselines use the approved Chromium reference environment.");
  await page.addInitScript(() => {
    Object.defineProperty(Crypto.prototype, "getRandomValues", {
      configurable: true,
      value(array: Uint32Array) { array.fill(123456789); return array; },
    });
  });

  const capture = async (name: string, route: string, width: number, height: number) => {
    await page.setViewportSize({ width, height });
    await page.goto(route, { waitUntil: "networkidle" });
    await stable(page);
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true, animations: "disabled" });
  };

  await capture("home-desktop", "/", 1440, 900);
  await capture("stays-results-mobile", `/stays?${query}`, 390, 844);
  await capture("stays-results-desktop", `/stays?${query}`, 1440, 900);
  await capture("shore-pavilion-tablet", "/stays/shore-pavilion", 768, 1024);
  await capture("destination-desktop", "/destination", 1440, 900);
  await capture("about-property-map-desktop", "/about", 1440, 900);

  await page.setViewportSize({ width: 1440, height: 900 });
  await booking(page, "configure");
  await stable(page);
  await expect(page).toHaveScreenshot("configure-desktop.png", { fullPage: true, animations: "disabled" });

  await page.setViewportSize({ width: 390, height: 844 });
  await booking(page, "errors");
  await stable(page);
  await expect(page).toHaveScreenshot("guest-errors-mobile.png", { fullPage: true, animations: "disabled" });

  await page.setViewportSize({ width: 1440, height: 900 });
  await booking(page, "review");
  await stable(page);
  await expect(page).toHaveScreenshot("review-desktop.png", { fullPage: true, animations: "disabled" });

  await page.setViewportSize({ width: 390, height: 844 });
  await booking(page, "confirmation");
  await stable(page);
  await expect(page).toHaveScreenshot("confirmation-mobile.png", { fullPage: true, animations: "disabled" });

  await page.goto("/");
  await page.locator("summary", { hasText: "Menu" }).click();
  await stable(page);
  await expect(page).toHaveScreenshot("navigation-mobile-open.png", { fullPage: true, animations: "disabled" });
});
