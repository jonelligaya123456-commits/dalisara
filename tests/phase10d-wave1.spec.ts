import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/stays", "/experiences", "/stays/shore-pavilion"] as const;

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth }));
  expect(dimensions.scrollWidth, `page-level overflow: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.width + 1);
}

test("Wave 1 routes express their frozen production modes without prototype controls", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /The coast, at a slower measure/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The property becomes the view." })).toBeVisible();
  await expect(page.getByText("Arrival Grove", { exact: true }).first()).toBeVisible();

  await page.goto("/stays");
  await expect(page.getByRole("heading", { level: 1, name: "Choose a relationship to the coast." })).toBeVisible();
  await expect(page.getByLabel("Accommodation relationship from inland shade to coastal edge")).toContainText("Inland shade");
  await expect(page.getByLabel("Accommodation relationship from inland shade to coastal edge")).toContainText("Coastal edge");
  await expect(page.getByRole("heading", { name: "Find the shape of your stay." })).toBeVisible();

  await page.goto("/experiences");
  await expect(page.getByRole("heading", { level: 1, name: "A day shaped by conditions." })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Experience rhythm phases" })).toContainText("First light");
  await expect(page.getByRole("navigation", { name: "Experience rhythm phases" })).toContainText("Leave it open");
  await expect(page.getByText("Wildlife sightings are never guaranteed.")).toBeVisible();

  await page.goto("/stays/shore-pavilion");
  await expect(page.getByRole("heading", { level: 1, name: /Shore Pavilion/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The roofline arrives before the view." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The final aperture is weather, water, and distance." })).toBeVisible();
  await expect(page.getByText("₱32,000", { exact: true })).toBeVisible();

  for (const route of routes) {
    await page.goto(route);
    await expect(page.getByText(/Engine A|Engine B|T1 ·|T2 ·|T3 ·|T4 ·|Phase 10B/i)).toHaveCount(0);
  }
});

test("Shore receives the signature detail while other stay templates remain stable", async ({ page }) => {
  await page.goto("/stays/shore-pavilion");
  await expect(page.getByRole("heading", { name: "Shore Pavilion at a glance." })).toBeVisible();
  await page.goto("/stays/grove-pavilion");
  await expect(page.getByRole("heading", { name: "The decision, made legible." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The roofline arrives before the view." })).toHaveCount(0);
});

test("canonical search and booking-domain presentation remain unchanged", async ({ page }) => {
  await page.goto("/stays?checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0");
  await expect(page.getByRole("heading", { name: "5 accommodation types available" })).toBeVisible();
  await expect(page.getByText("12 Oct 2026 – 16 Oct 2026", { exact: true })).toBeVisible();
  const shore = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Shore Pavilion" }) });
  await expect(shore).toContainText("₱128,000 accommodation for 4 nights");
  await expect(shore).toContainText("₱32,000 / night");
});

test("Home keeps a complete reduced-motion baseline and does not initialize WebGL", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const run = page.locator("[data-enhanced][data-renderer-state]");
  await expect(run).toHaveAttribute("data-enhanced", "false");
  await expect(run).toHaveAttribute("data-renderer-state", "idle");
  await expect(page.getByRole("heading", { name: "Nine zones, held in one coastal sequence." })).toBeVisible();
  await context.close();
});

test("Home retains its complete DOM composition when WebGL2 is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, contextId: string, ...args: unknown[]) {
      if (contextId === "webgl2") return null;
      return original.call(this, contextId, ...args as []);
    } as typeof original;
  });
  await page.goto("/");
  const run = page.locator("[data-enhanced][data-renderer-state]");
  await run.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.8));
  await expect(run).toHaveAttribute("data-renderer-state", "failed", { timeout: 10_000 });
  await expect(page.getByRole("heading", { name: "Nine zones, held in one coastal sequence." })).toBeVisible();
});

for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }]) {
  test(`Wave 1 routes avoid page overflow at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const route of routes) {
      await page.goto(route);
      await expectNoHorizontalOverflow(page);
    }
  });
}

test("Wave 1 routes have no serious or critical axe findings", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical"), route).toEqual([]);
  }
});

test("Wave 1 routes keep a clean local runtime and request boundary", async ({ page }) => {
  const errors: string[] = [];
  const external: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => { if (!request.url().startsWith("http://127.0.0.1:3100")) external.push(request.url()); });
  for (const route of routes) {
    await page.goto(route);
    await page.locator("main#main-content").evaluate((element) => element.scrollTo?.(0, element.scrollHeight));
  }
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});
