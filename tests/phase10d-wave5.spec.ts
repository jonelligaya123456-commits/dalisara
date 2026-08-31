import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const canonicalSearch = `/stays?${canonicalQuery}`;
const sessionKey = "dalisara.booking-draft";

async function selectShore(page: Page) {
  await page.goto(canonicalSearch);
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await expect(page.getByRole("heading", { name: "Set the terms of this stay." })).toBeVisible();
}

async function reachGuest(page: Page) {
  await selectShore(page);
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await page.getByRole("button", { name: "Continue to guest details" }).click();
}

test("six-stage journey preserves canonical pricing and truthful simulated completion", async ({ page }) => {
  await page.goto(canonicalSearch);
  await expect(page.getByText("Stage 02 of 06 · Selection")).toBeVisible();
  const shore = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Shore Pavilion" }) });
  await expect(shore).toContainText("₱128,000 accommodation for 4 nights");
  await expect(shore).toContainText("₱32,000 / night");
  await shore.getByRole("button", { name: "Select Shore Pavilion" }).click();

  const progress = page.getByRole("navigation", { name: "Stay-planning progress" });
  await expect(progress.getByRole("listitem")).toHaveCount(6);
  await expect(progress.getByText("Configure", { exact: true })).toBeVisible();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await expect(page.getByLabel("Booking summary")).toContainText("₱137,500");
  await expect(page.getByLabel("Booking summary").getByText("₱68,750", { exact: true })).toHaveCount(2);

  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await page.getByLabel("Lead guest full name Required").fill("Synthetic Wave Five Guest");
  await page.getByLabel("Email Required").fill("wave5.synthetic@example.invalid");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await expect(page.getByText("No operating inventory is queried")).toBeVisible();
  await expect(page.getByRole("button", { name: "Complete simulated booking" })).toHaveAttribute("aria-describedby", "simulation-boundary");
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await expect(page.getByRole("heading", { name: "The stay has been shaped—not reserved." })).toBeVisible();
  await expect(page.getByText("No reservation was created.")).toBeVisible();
  await expect(page.getByText("No payment was processed.")).toBeVisible();
  expect(await page.evaluate((key) => sessionStorage.getItem(key), sessionKey)).toBeNull();
});

test("validation recovery keeps focus, semantics, and privacy-safe values", async ({ page }) => {
  const sentinel = "WAVE5-PII-SENTINEL";
  const requests: string[] = [];
  const consoleMessages: string[] = [];
  page.on("request", (request) => requests.push(`${request.url()} ${request.postData() ?? ""}`));
  page.on("console", (message) => consoleMessages.push(message.text()));
  await reachGuest(page);
  await page.getByLabel("Lead guest full name Required").fill(sentinel);
  await page.getByLabel("Email Required").fill("invalid-email");
  await page.getByRole("button", { name: "Review this stay" }).click();
  const alert = page.getByRole("main").getByRole("alert");
  await expect(alert).toBeFocused();
  await expect(page.getByLabel("Email Required")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Email Required").fill("wave5.valid@example.invalid");
  await page.getByRole("button", { name: "Review this stay" }).click();
  expect(page.url()).not.toContain(sentinel);
  const browserState = await page.evaluate(() => ({
    session: JSON.stringify(sessionStorage),
    local: JSON.stringify(localStorage),
    cookies: document.cookie,
  }));
  expect(JSON.stringify(browserState)).not.toContain(sentinel);
  expect(requests.join("\n")).not.toContain(sentinel);
  expect(consoleMessages.join("\n")).not.toContain(sentinel);
  expect(new Set(requests.map((entry) => new URL(entry.split(" ")[0]).origin))).toEqual(new Set(["http://127.0.0.1:3100"]));
});

test("responsive transaction states reflow without page-level overflow", async ({ page }) => {
  for (const viewport of [
    { width: 320, height: 720 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto(canonicalSearch);
    await expect(page.getByRole("button", { name: "Select Shore Pavilion" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width + 1);
    await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
    await expect(page.getByRole("navigation", { name: "Stay-planning progress" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width + 1);
  }
});

test("text spacing, forced colors, reduced motion, targets, and keyboard focus remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(canonicalSearch);
  await page.addStyleTag({ content: "* { letter-spacing: .12em !important; word-spacing: .16em !important; } p, li, dd, label { line-height: 2 !important; } p { margin-bottom: 2em !important; }" });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  const select = page.getByRole("button", { name: "Select Shore Pavilion" });
  const box = await select.boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
  expect(box?.width).toBeGreaterThanOrEqual(44);
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await select.focus();
  expect(await select.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Set the terms of this stay." })).toBeVisible();
  expect(await page.locator("main").evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
});

test("representative Wave 5 states have no serious or critical axe findings", async ({ page }) => {
  const audit = async (label: string) => {
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), label).toEqual([]);
  };
  await page.goto(canonicalSearch);
  await audit("Selection");
  await reachGuest(page);
  await audit("Guest details");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await audit("Guest validation");
  await page.getByLabel("Lead guest full name Required").fill("Synthetic Axe Guest");
  await page.getByLabel("Email Required").fill("wave5.axe@example.invalid");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await audit("Review");
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await audit("Confirmation");
});

test("edge states retain explicit recovery without inventing inventory", async ({ page }) => {
  await page.goto("/stays?checkIn=2026-12-19&checkOut=2026-12-22&adults=2&children=0&infants=0");
  await expect(page.getByText("Any stay containing a Festive night requires at least five nights.")).toBeVisible();
  await page.goto("/stays?checkIn=2026-09-01&checkOut=2026-09-04&adults=2&children=0&infants=0");
  await expect(page.getByRole("heading", { name: "No accommodation types are available for these dates." })).toBeVisible();
  await page.goto("/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=7&children=0&infants=0");
  await expect(page.getByRole("heading", { name: "No single accommodation fits this party." })).toBeVisible();
  await page.goto(`/plan-your-stay?${canonicalQuery}`);
  await expect(page.getByRole("heading", { name: "Choose an accommodation before configuration." })).toBeVisible();
  await page.goto("/plan-your-stay/confirmation");
  await expect(page.getByRole("heading", { name: "There is no active completed stay." })).toBeVisible();
});

test("browser history and safe session restoration keep the route authoritative", async ({ page }) => {
  await selectShore(page);
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await page.reload();
  await expect(page.getByLabel("Puerto Princesa private transfer", { exact: false })).toBeChecked();
  await page.getByRole("link", { name: "Change dates or guests" }).click();
  await expect(page).toHaveURL(new RegExp(canonicalQuery));
  await page.getByLabel("Check-out").fill("2026-10-17");
  await page.getByRole("button", { name: "Search stays" }).click();
  await page.goBack();
  await expect(page).toHaveURL(/checkOut=2026-10-16/);
  const stored = await page.evaluate((key) => JSON.parse(sessionStorage.getItem(key) ?? "null"), sessionKey);
  expect(stored).toMatchObject({ version: 2, selectedTransfer: "puerto-princesa-private" });
});
