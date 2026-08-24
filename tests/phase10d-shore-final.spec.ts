import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const route = "/stays/shore-pavilion";

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.clientWidth + 1);
}

async function expectOpeningInFirstViewport(page: Page) {
  const opening = page.locator("[data-shore-opening]");
  const title = opening.getByRole("heading", { level: 1, name: /Shore Pavilion/ });
  const threshold = opening.locator("[data-media-id='DAL-P3-010']");
  await expect(opening).toBeVisible();
  await expect(title).toBeVisible();
  await expect(threshold).toBeVisible();

  const geometry = await page.evaluate(() => {
    const viewportHeight = window.innerHeight;
    const opening = document.querySelector<HTMLElement>("[data-shore-opening]")!;
    const title = opening.querySelector<HTMLElement>("h1")!;
    const threshold = opening.querySelector<HTMLElement>("[data-media-id='DAL-P3-010']")!;
    const rect = (element: HTMLElement) => {
      const box = element.getBoundingClientRect();
      return { top: box.top, bottom: box.bottom, left: box.left, right: box.right, width: box.width, height: box.height };
    };
    return { viewportHeight, opening: rect(opening), title: rect(title), threshold: rect(threshold) };
  });

  expect(geometry.opening.top).toBeLessThan(geometry.viewportHeight);
  expect(geometry.title.top).toBeLessThan(geometry.viewportHeight);
  expect(geometry.threshold.top).toBeLessThan(geometry.viewportHeight * .55);
  expect(Math.min(geometry.threshold.bottom, geometry.viewportHeight) - Math.max(geometry.threshold.top, 0)).toBeGreaterThan(geometry.viewportHeight * .3);
}

test("Shore opening establishes identity and architectural threshold in the desktop first viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(route);
  await expectOpeningInFirstViewport(page);
  await expectNoHorizontalOverflow(page);
});

test("Shore opening is independently composed for the mobile first viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(route);
  await expectOpeningInFirstViewport(page);
  await expectNoHorizontalOverflow(page);
});

for (const viewport of [
  { width: 320, height: 900, label: "400% reflow width" },
  { width: 720, height: 900, label: "200% reflow width" },
  { width: 768, height: 1024, label: "tablet" },
]) {
  test(`Shore remains usable without page overflow at ${viewport.label}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1, name: /Shore Pavilion/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Check dates and availability" })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });
}

test("visitor-facing asset-development commentary is absent from DOM and accessible text", async ({ page }) => {
  await page.goto(route);
  await expect(page.getByText("Image sequence note", { exact: true })).toHaveCount(0);
  await expect(page.getByText(/matched approach-to-horizon sequence/i)).toHaveCount(0);
  await expect(page.locator("aside[aria-label*='Image sequence']")).toHaveCount(0);
  expect(await page.locator("body").innerText()).not.toMatch(/Image sequence note|matched approach-to-horizon sequence/i);
});

test("repeated crops retain one informative alternative per distinct asset meaning", async ({ page }) => {
  await page.goto(route);
  await expect(page.getByAltText("A low timber and plaster threshold opens from a rain-washed grove toward a distant pale coast.")).toHaveCount(1);
  await expect(page.getByAltText("A timber and plaster coastal bedroom opens onto a deep covered terrace after rain.")).toHaveCount(1);
  await expect(page.getByAltText("A lone figure follows a wet shaded path beside a long coast as rain passes over the water.")).toHaveCount(1);
  await expect(page.getByAltText("A shaded, single-level coastal pavilion opens through a rain-washed grove toward a broad grey-blue horizon.")).toHaveCount(1);
});

test("Shore canon, rates, sequence, and decision action remain unchanged", async ({ page }) => {
  await page.goto(route);
  await expect(page.getByRole("heading", { name: "The roofline arrives before the view." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The final aperture is weather, water, and distance." })).toBeVisible();
  await expect(page.getByText("64 m² plus outdoor space", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("₱32,000", { exact: true })).toBeVisible();
  await expect(page.getByText("₱38,500", { exact: true })).toBeVisible();
  await expect(page.getByText("₱43,500", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Check dates and availability" })).toHaveAttribute("href", "/stays");
});

test("Shore has no serious or critical automated accessibility findings", async ({ page }) => {
  await page.goto(route);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);
});

test("reduced-motion and animation-off baselines keep the complete opening meaning", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(route);
  await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" });
  await expectOpeningInFirstViewport(page);
  await context.close();
});

test("text-spacing overrides do not break the Shore opening or page reflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(route);
  await page.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}" });
  await expect(page.getByRole("heading", { level: 1, name: /Shore Pavilion/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Check dates and availability" })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("forced colors preserves essential Shore identity and decisions", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, forcedColors: "active" });
  const page = await context.newPage();
  await page.goto(route);
  await expect(page.getByRole("heading", { level: 1, name: /Shore Pavilion/ })).toBeVisible();
  await expect(page.locator("[data-media-id='DAL-P3-010']")).toBeVisible();
  await expect(page.getByRole("link", { name: "Check dates and availability" })).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await context.close();
});

test("opening layers do not intercept title hit testing or create focusable decoration", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(route);
  const hit = await page.locator("[data-shore-opening] h1").evaluate((title) => {
    const box = title.getBoundingClientRect();
    const element = document.elementFromPoint(box.left + box.width * .25, box.top + box.height * .5);
    return { tag: element?.tagName, insideTitle: element === title || Boolean(element?.closest("h1")) };
  });
  expect(hit.insideTitle, JSON.stringify(hit)).toBe(true);
  await expect(page.locator("[data-shore-opening] [tabindex], [data-shore-opening] a, [data-shore-opening] button")).toHaveCount(0);
});

test("Shore keeps a clean same-origin runtime boundary", async ({ page }) => {
  const errors: string[] = [];
  const external: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => { if (!request.url().startsWith("http://127.0.0.1:3100")) external.push(request.url()); });
  await page.goto(route);
  await page.getByRole("link", { name: "Check dates and availability" }).scrollIntoViewIfNeeded();
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});
