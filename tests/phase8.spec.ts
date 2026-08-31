import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const canonicalSearch = `/stays?${canonicalQuery}`;
const publicRoutes = [
  "/", "/stays", "/stays/grove-pavilion", "/stays/shore-pavilion", "/stays/pool-villa",
  "/stays/family-pool-villa", "/stays/dalisara-house", "/dining", "/wellness", "/experiences",
  "/destination", "/getting-here", "/about", "/accessibility", "/faq", "/policies", "/contact",
  "/privacy", "/project-note", "/plan-your-stay", "/plan-your-stay/confirmation",
] as const;

async function reachGuestDetails(page: Page) {
  await page.goto(canonicalSearch);
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await page.getByRole("button", { name: "Continue to guest details" }).click();
}

async function reachReview(page: Page) {
  await reachGuestDetails(page);
  await page.getByLabel("Lead guest full name Required").fill("Phase Eight Guest");
  await page.getByLabel("Email Required").fill("phase8@example.test");
  await page.getByRole("button", { name: "Review this stay" }).click();
}

test("all public routes retain truthful unique metadata and the standalone noindex boundary", async ({ page, request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const route of publicRoutes) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), route).toBe(200);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(title, `${route} title`).toBeTruthy();
    expect(description, `${route} description`).toBeTruthy();
    expect(titles.has(title), `${route} duplicate title`).toBe(false);
    expect(descriptions.has(description ?? ""), `${route} duplicate description`).toBe(false);
    titles.add(title);
    descriptions.add(description ?? "");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex.*follow|follow.*noindex/i);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /fictional/i);
  }
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toMatch(/User-Agent: \*[\s\S]*Allow: \//);
  expect((await request.get("/sitemap.xml")).status()).toBe(404);
});

test("contact remains a local-only demonstration with no endpoint or delivery surface", async ({ page }) => {
  await page.goto("/contact");
  const form = page.locator("form");
  await expect(form).toHaveCount(1);
  await expect(form).not.toHaveAttribute("action");
  await expect(form.locator("[name]")).toHaveCount(0);
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
  await expect(page.getByRole("main")).toContainText("without delivering an enquiry");
  await expect(page.getByRole("main")).toContainText("no message will be sent to an operating resort or external service");
});

test("property map exposes a complete A-I atlas plus a linear reading alternative", async ({ page }) => {
  await page.goto("/about");
  const map = page.getByRole("list", { name: "Property map zones" });
  await expect(map.getByRole("listitem")).toHaveCount(9);
  await expect(page.getByText("It is not to scale and does not show a real address, parcel, road alignment, or coordinate.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Read the property from arrival to coast" })).toBeVisible();
  await expect(map.locator("a, button, [tabindex]")).toHaveCount(0);
});

test("representative release states have no serious or critical axe findings", async ({ page }) => {
  const audit = async (label: string) => {
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), label).toEqual([]);
  };
  for (const route of ["/", canonicalSearch, "/stays/shore-pavilion", "/destination", "/about", "/accessibility", "/contact"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await audit(route);
  }
  await reachGuestDetails(page);
  await page.getByRole("button", { name: "Review this stay" }).click();
  await audit("Guest Details errors");
  await page.getByLabel("Lead guest full name Required").fill("Axe Guest");
  await page.getByLabel("Email Required").fill("axe@example.test");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await audit("Review");
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await audit("Confirmation");
});

test("focus remains visible and unobscured through validation and a contracted mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await reachGuestDetails(page);
  await page.getByRole("button", { name: "Review this stay" }).click();
  const alert = page.getByRole("main").getByRole("alert");
  await expect(alert).toBeFocused();
  await page.getByLabel("Email Required").focus();
  await page.setViewportSize({ width: 390, height: 500 });
  await page.getByLabel("Email Required").evaluate((element) => element.scrollIntoView({ block: "center" }));
  const geometry = await page.getByLabel("Email Required").evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const topElement = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return {
      top: rect.top,
      bottom: rect.bottom,
      viewport: innerHeight,
      visibleAtCenter: topElement === element || element.contains(topElement),
      outline: getComputedStyle(element).outlineStyle,
    };
  });
  expect(geometry.top).toBeGreaterThanOrEqual(0);
  expect(geometry.bottom).toBeLessThanOrEqual(geometry.viewport);
  expect(geometry.visibleAtCenter).toBe(true);
  expect(geometry.outline).not.toBe("none");
});

test("landscape, long dates, PHP prices, errors, navigation, and footer access do not overflow", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  for (const route of [canonicalSearch, "/about", "/policies"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(845);
    await expect(page.locator("footer")).toBeAttached();
  }
  await reachGuestDetails(page);
  await page.getByRole("button", { name: "Review this stay" }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(845);
  await expect(page.getByText("12 Oct 2026 – 16 Oct 2026", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Booking summary")).toContainText("₱137,500");
});

test("booking action targets remain at least 44 CSS pixels and do not require dragging", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(canonicalSearch);
  const controls = [
    page.getByRole("button", { name: "Search stays" }),
    page.getByRole("button", { name: "Select Shore Pavilion" }),
  ];
  for (const control of controls) {
    const box = await control.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
  }
  await expect(page.locator('[draggable="true"]')).toHaveCount(0);
});

test("runtime, console, and network remain same-origin and failure-free on representative routes", async ({ page }) => {
  const errors: string[] = [];
  const failed: string[] = [];
  const external: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error" || message.type() === "warning") errors.push(message.text()); });
  page.on("requestfailed", (request) => failed.push(`${request.url()} ${request.failure()?.errorText ?? ""}`));
  page.on("request", (request) => { if (new URL(request.url()).origin !== "http://127.0.0.1:3100") external.push(request.url()); });
  for (const route of ["/", canonicalSearch, "/about", "/contact", "/privacy", "/plan-your-stay/confirmation"]) {
    await page.goto(route, { waitUntil: "networkidle" });
  }
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
  expect(external).toEqual([]);
});

test("canonical booking arithmetic and consequential disclosures survive final regression", async ({ page }) => {
  await reachReview(page);
  const summary = page.getByLabel("Booking summary");
  await expect(summary).toContainText("₱128,000");
  await expect(summary).toContainText("₱9,500 one way");
  await expect(summary).toContainText("₱137,500");
  await expect(summary.getByText("₱68,750", { exact: true })).toHaveCount(2);
  await expect(page.getByText("No operating inventory is queried")).toBeVisible();
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await expect(page.getByText("No reservation was created.")).toBeVisible();
  await expect(page.getByText("No payment was processed.")).toBeVisible();
});
