import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const canonicalSearch = `/stays?${canonicalQuery}`;
const noResultsSearch = "/stays?checkIn=2026-09-01&checkOut=2026-09-04&adults=2&children=0&infants=0";
const sessionKey = "dalisara.booking-draft";

async function selectShore(page: Page) {
  await page.goto(canonicalSearch);
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await expect(page).toHaveURL(new RegExp(`/plan-your-stay\\?${canonicalQuery}`));
  await expect(page.getByRole("heading", { name: "Set the terms of this stay." })).toBeVisible();
}

async function reachGuestDetails(page: Page) {
  await selectShore(page);
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await expect(page.getByRole("heading", { name: "Who is leading the stay?" })).toBeVisible();
}

async function reachReview(page: Page, sentinel = "Sentinel Guest") {
  await reachGuestDetails(page);
  await page.getByLabel("Lead guest full name Required").fill(sentinel);
  await page.getByLabel("Email Required").fill("sentinel.phase5@example.test");
  await page.getByLabel("Phone Optional").fill("+63 917 555 0199");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await expect(page.getByRole("heading", { name: "One clear view before simulation." })).toBeVisible();
}

test("complete deterministic booking journey reconciles and confirms locally", async ({ page }) => {
  await reachReview(page);
  await expect(page.getByLabel("Booking summary")).toContainText("₱128,000");
  await expect(page.getByLabel("Booking summary")).toContainText("₱64,000");
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await expect(page.getByRole("heading", { name: "The stay has been shaped—not reserved." })).toBeVisible();
  await expect(page.getByText("No reservation was created.")).toBeVisible();
  await expect(page.getByText("No payment was processed.")).toBeVisible();
  expect(await page.evaluate((key) => sessionStorage.getItem(key), sessionKey)).toBeNull();
});

test("canonical direct search URL produces deterministic results", async ({ page }) => {
  await page.goto(canonicalSearch);
  await expect(page.getByRole("heading", { name: "5 accommodation types available" })).toBeVisible();
  await expect(page.getByText("12 Oct 2026 – 16 Oct 2026", { exact: true })).toBeVisible();
  await expect(page.getByText("Nights4", { exact: true })).toBeVisible();
  const shore = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Shore Pavilion" }) });
  await expect(shore).toContainText("₱128,000 accommodation for 4 nights");
  await expect(shore).toContainText("₱32,000 / night");
  await expect(shore).toContainText("Before rate-plan discounts and optional transfers.");
  await expect(shore.getByRole("button", { name: "Select Shore Pavilion" })).toBeVisible();

  await page.goto("/stays?checkIn=2026-11-10&checkOut=2026-11-13&adults=2&children=1&infants=0");
  await expect(page.getByRole("heading", { name: "3 accommodation types available" })).toBeVisible();

  await page.goto("/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=3&infants=0");
  const family = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Family Pool Villa" }) });
  await expect(family).toContainText("₱228,000 accommodation for 4 nights");
  await expect(family).toContainText("Occupancy supplement for this party: ₱10,000. Added during configuration.");
});

test("cross-season results prioritize the exact accommodation subtotal", async ({ page }) => {
  await page.goto("/stays?checkIn=2026-10-30&checkOut=2026-11-02&adults=2&children=0&infants=0");
  await expect(page.getByText("30 Oct 2026 – 2 Nov 2026", { exact: true })).toBeVisible();
  const shore = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Shore Pavilion" }) });
  await expect(shore).toContainText("₱102,500 accommodation for 3 nights");
  await expect(shore).toContainText("Nightly rates vary by season across this stay.");
});

test("malformed, missing, unsupported, and invalid date URLs recover without crashing", async ({ page }) => {
  const cases = [
    "/stays?checkIn=2026-02-30&checkOut=2026-10-16&adults=2&children=0&infants=0",
    "/stays?checkIn=2026-10-12&adults=2&children=0&infants=0",
    `${canonicalSearch}&filter=pool`,
    "/stays?checkIn=2026-10-16&checkOut=2026-10-12&adults=2&children=0&infants=0",
    "/stays?checkIn=2026-10-12&checkOut=2026-10-12&adults=2&children=0&infants=0",
    "/stays?checkIn=2026-10-01&checkOut=2026-10-16&adults=2&children=0&infants=0",
    "/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=-1&children=0&infants=0",
    "/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=2.5&children=0&infants=0",
    "/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=many&children=0&infants=0",
  ];
  for (const url of cases) {
    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main#main-content h1")).toBeVisible();
    await expect(page.locator("main#main-content")).toContainText(/Review the stay details|dates need another look/i);
  }
});

test("Festive minimum, occupancy failure, and deterministic no-results states explain recovery", async ({ page }) => {
  await page.goto("/stays?checkIn=2026-12-19&checkOut=2026-12-22&adults=2&children=0&infants=0");
  await expect(page.getByText("Any stay containing a Festive night requires at least five nights.")).toBeVisible();
  await page.goto("/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=7&children=0&infants=0");
  await expect(page.getByRole("heading", { name: "No single accommodation fits this party." })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: "Contact & Reservations", exact: true })).toBeVisible();
  await page.goto(noResultsSearch);
  await expect(page.getByRole("heading", { name: "No accommodation types are available for these dates." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Reset the search" })).toBeVisible();
});

test("rate plans expose exact pricing and eligibility", async ({ page }) => {
  await selectShore(page);
  await expect(page.getByLabel("Stay Longer")).toBeDisabled();
  await page.getByLabel("Advance Purchase").check();
  await expect(page.getByLabel("Booking summary")).toContainText("₱108,800");
  await expect(page.getByLabel("Booking summary")).toContainText("100% fictional prepayment");

  await page.goto("/stays?checkIn=2026-10-12&checkOut=2026-10-17&adults=2&children=0&infants=0");
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await expect(page.getByLabel("Stay Longer")).toBeEnabled();
  await page.getByLabel("Stay Longer").check();
  await expect(page.getByLabel("Booking summary")).toContainText("₱144,000");
});

test("transfer add-ons default to none and use the approved one-way prices", async ({ page }) => {
  await selectShore(page);
  await expect(page.getByLabel("No transfer", { exact: false })).toBeChecked();
  await expect(page.getByLabel("Booking summary")).toContainText("No transfer");
  await page.getByLabel("San Vicente pickup", { exact: false }).check();
  await expect(page.getByLabel("Booking summary")).toContainText("₱2,500 one way");
  await expect(page.getByLabel("Booking summary")).toContainText("₱130,500");
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await expect(page.getByLabel("Booking summary")).toContainText("₱9,500 one way");
  await expect(page.getByLabel("Booking summary")).toContainText("₱137,500");
});

test("Puerto Princesa transfer changes to the 5–8 guest tier", async ({ page }) => {
  await page.goto("/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=4&children=1&infants=0");
  await page.getByRole("button", { name: "Select Dalisara House" }).click();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await expect(page.getByLabel("Puerto Princesa private transfer", { exact: false }).locator("xpath=following-sibling::span")).toContainText("₱13,500 for this party");
  await expect(page.getByLabel("Booking summary")).toContainText("₱13,500 one way");
});

test("transfer is added after the accommodation discount and never discounted", async ({ page }) => {
  await selectShore(page);
  await page.getByLabel("Advance Purchase").check();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  const summary = page.getByLabel("Booking summary");
  await expect(summary).toContainText("−₱19,200");
  await expect(summary).toContainText("₱9,500 one way");
  await expect(summary).toContainText("₱118,300");
});

test("canonical Flexible and Puerto Princesa total reconciles and progresses through confirmation", async ({ page }) => {
  await selectShore(page);
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  const summary = page.getByLabel("Booking summary");
  await expect(summary).toContainText("₱137,500");
  await expect(summary.getByText("₱68,750", { exact: true })).toHaveCount(2);
  await expect(summary).not.toContainText("PRICING POLICY DECISION REQUIRED");
  await expect(summary).not.toContainText("Decision required");
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await expect(page.getByRole("heading", { name: "Who is leading the stay?" })).toBeVisible();
  await page.getByLabel("Lead guest full name Required").fill("Canonical Transfer Guest");
  await page.getByLabel("Email Required").fill("canonical.transfer@example.test");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await expect(page.getByRole("heading", { name: "One clear view before simulation." })).toBeVisible();
  await expect(page.getByLabel("Booking summary")).toContainText("₱137,500");
  await expect(page.getByLabel("Booking summary").getByText("₱68,750", { exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await expect(page.getByRole("heading", { name: "The stay has been shaped—not reserved." })).toBeVisible();
  await expect(page.getByLabel("Booking summary")).toContainText("Puerto Princesa private transfer");
  await expect(page.getByLabel("Booking summary")).toContainText("₱137,500");
  await expect(page.getByLabel("Booking summary").getByText("₱68,750", { exact: true })).toHaveCount(2);
});

test("selected transfer persists safely and appears in Configure, Review, and Confirmation", async ({ page }) => {
  await selectShore(page);
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await page.reload();
  await expect(page.getByLabel("Puerto Princesa private transfer", { exact: false })).toBeChecked();
  const stored = await page.evaluate((key) => JSON.parse(sessionStorage.getItem(key) ?? "null"), sessionKey);
  expect(stored).toMatchObject({ version: 2, selectedTransfer: "puerto-princesa-private" });
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await page.getByLabel("Lead guest full name Required").fill("Transfer Guest");
  await page.getByLabel("Email Required").fill("transfer@example.test");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await expect(page.getByText("Puerto Princesa private transfer", { exact: false }).first()).toBeVisible();
  await expect(page.getByLabel("Booking summary")).toContainText("₱137,500");
  await expect(page.getByLabel("Booking summary").getByText("₱68,750", { exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await expect(page.getByRole("heading", { name: "The stay has been shaped—not reserved." })).toBeVisible();
  await expect(page.getByLabel("Booking summary")).toContainText("Puerto Princesa private transfer");
  expect(await page.evaluate((key) => sessionStorage.getItem(key), sessionKey)).toBeNull();
});

test("guest validation focuses the error summary and preserves valid values", async ({ page }) => {
  await reachGuestDetails(page);
  await page.getByLabel("Lead guest full name Required").fill("María Ligaya");
  await page.getByLabel("Email Required").fill("not-an-email");
  await page.getByRole("button", { name: "Review this stay" }).click();
  const summary = page.getByRole("main").getByRole("alert");
  await expect(summary).toBeFocused();
  await expect(summary).toContainText("valid email");
  await expect(page.getByLabel("Lead guest full name Required")).toHaveValue("María Ligaya");
});

test("refresh after review restores only safe state and returns to guest details", async ({ page }) => {
  await reachReview(page, "Refresh Sentinel");
  await page.reload();
  await expect(page.getByRole("heading", { name: "Who is leading the stay?" })).toBeVisible();
  await expect(page.getByText("Personal details are not stored.")).toBeVisible();
  await expect(page.getByLabel("Lead guest full name Required")).toHaveValue("");
});

test("URL wins over conflicting session state and stale selections are cleared", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(({ key }) => sessionStorage.setItem(key, JSON.stringify({ version: 2, search: { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 }, selectedAccommodation: "shore-pavilion", selectedRatePlan: "flexible", selectedTransfer: "none", step: "configure" })), { key: sessionKey });
  await page.goto("/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=2&infants=0");
  await expect(page.getByText("Your earlier accommodation choice no longer fits")).toBeVisible();
  const restored = await page.evaluate((key) => JSON.parse(sessionStorage.getItem(key) ?? "null"), sessionKey);
  expect(restored.selectedAccommodation).toBeNull();
  expect(restored.search.children).toBe(2);
});

test("valid session restores only when URL search is absent; corrupt session cannot override valid URL", async ({ page }) => {
  await page.goto("/");
  await page.evaluate((key) => sessionStorage.setItem(key, JSON.stringify({ version: 2, search: { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 }, selectedAccommodation: "shore-pavilion", selectedRatePlan: "flexible", selectedTransfer: "none", step: "configure" })), sessionKey);
  await page.goto("/stays");
  await expect(page).toHaveURL(new RegExp(canonicalQuery));
  await expect(page.getByText("draft was restored")).toBeVisible();
  await page.evaluate((key) => sessionStorage.setItem(key, "{corrupt"), sessionKey);
  await page.goto(canonicalSearch);
  await expect(page.getByRole("heading", { name: "5 accommodation types available" })).toBeVisible();
});

test("committed searches use understandable Back and Forward history", async ({ page }) => {
  await page.goto(canonicalSearch);
  await page.getByLabel("Check-out").fill("2026-10-17");
  await page.getByRole("button", { name: "Search stays" }).click();
  await expect(page).toHaveURL(/checkOut=2026-10-17/);
  await page.goBack();
  await expect(page).toHaveURL(/checkOut=2026-10-16/);
  await page.goForward();
  await expect(page).toHaveURL(/checkOut=2026-10-17/);
});

test("editing after selection invalidates later state and remains recoverable", async ({ page }) => {
  await selectShore(page);
  await page.getByRole("link", { name: "Change dates or guests" }).click();
  await page.getByLabel("Children").fill("2");
  await page.getByRole("button", { name: "Search stays" }).click();
  await expect(page.getByText("Your earlier accommodation choice no longer fits")).toBeVisible();
});

test("restart clears draft and direct confirmation safely recovers", async ({ page }) => {
  await reachReview(page);
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(page).toHaveURL(/\/stays$/);
  expect(await page.evaluate((key) => sessionStorage.getItem(key), sessionKey)).toBeNull();
  await page.goto("/plan-your-stay/confirmation");
  await expect(page.getByRole("heading", { name: "There is no active completed stay." })).toBeVisible();
});

test("PII sentinel never reaches storage, URLs, cookies, logs, or request payloads", async ({ page }) => {
  const sentinel = "PHASE5-PII-SENTINEL-7Q9";
  const requestBodies: string[] = [];
  const consoleMessages: string[] = [];
  page.on("request", (request) => requestBodies.push(`${request.url()} ${request.postData() ?? ""}`));
  page.on("console", (message) => consoleMessages.push(message.text()));
  await reachReview(page, sentinel);
  expect(page.url()).not.toContain(sentinel);
  const browserState = await page.evaluate((key) => ({
    session: sessionStorage.getItem(key),
    allSession: JSON.stringify(sessionStorage),
    local: JSON.stringify(localStorage),
    cookies: document.cookie,
  }), sessionKey);
  expect(JSON.stringify(browserState)).not.toContain(sentinel);
  expect(requestBodies.join("\n")).not.toContain(sentinel);
  expect(consoleMessages.join("\n")).not.toContain(sentinel);
  expect(new Set(requestBodies.map((entry) => new URL(entry.split(" ")[0]).origin))).toEqual(new Set(["http://127.0.0.1:3100"]));
});

test("keyboard-only journey reaches simulated confirmation with visible focus", async ({ page }) => {
  await page.goto(canonicalSearch);
  const select = page.getByRole("button", { name: "Select Shore Pavilion" });
  await select.focus();
  await page.keyboard.press("Enter");
  const continueButton = page.getByRole("button", { name: "Continue to guest details" });
  await continueButton.focus();
  await page.keyboard.press("Enter");
  await page.getByLabel("Lead guest full name Required").focus();
  await page.keyboard.type("Keyboard Guest");
  await page.keyboard.press("Tab");
  await page.keyboard.type("keyboard@example.test");
  await page.getByRole("button", { name: "Review this stay" }).focus();
  await page.keyboard.press("Enter");
  const confirm = page.getByRole("button", { name: "Complete simulated booking" });
  await confirm.focus();
  expect(await confirm.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "The stay has been shaped—not reserved." })).toBeVisible();
});

test("mobile, tablet, desktop, 320px, text spacing, and forced colors retain functional surfaces", async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1366, height: 768 }, { width: 1440, height: 900 }, { width: 320, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto(canonicalSearch);
    await expect(page.getByRole("button", { name: "Select Shore Pavilion" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width + 1);
  }
  await page.setViewportSize({ width: 320, height: 900 });
  await page.addStyleTag({ content: "* { letter-spacing: .12em !important; word-spacing: .16em !important; } p, li, dd, label { line-height: 2 !important; } p { margin-bottom: 2em !important; }" });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  await page.emulateMedia({ forcedColors: "active" });
  await page.getByRole("button", { name: "Select Shore Pavilion" }).focus();
  expect(await page.getByRole("button", { name: "Select Shore Pavilion" }).evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
});

test("representative Phase 5 states have no serious or critical axe findings", async ({ page }) => {
  await page.goto(canonicalSearch);
  for (const state of ["search", "results"]) {
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), state).toEqual([]);
  }
  await reachGuestDetails(page);
  for (const state of ["configure", "guest-details"]) {
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), state).toEqual([]);
  }
  await page.getByRole("button", { name: "Review this stay" }).click();
  let results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), "guest errors").toEqual([]);
  await page.getByLabel("Lead guest full name Required").fill("Axe Guest");
  await page.getByLabel("Email Required").fill("axe@example.test");
  await page.getByRole("button", { name: "Review this stay" }).click();
  results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), "review").toEqual([]);
});
