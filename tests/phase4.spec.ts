import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/stays", "/stays/grove-pavilion", "/stays/shore-pavilion", "/stays/pool-villa", "/stays/family-pool-villa", "/stays/dalisara-house", "/dining", "/wellness", "/experiences", "/destination", "/getting-here", "/about", "/accessibility", "/faq", "/policies", "/contact", "/privacy", "/project-note", "/plan-your-stay"];
const viewports = [{ width: 360, height: 800 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1366, height: 768 }, { width: 1440, height: 900 }];

for (const viewport of viewports) {
  test(`Phase 4 route matrix reflows at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const route of routes) {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), route).toBe(200);
      await expect(page.locator("main#main-content h1"), route).toBeVisible();
      const geometry = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
      expect(geometry.scroll, `${route} overflow`).toBeLessThanOrEqual(geometry.client + 1);
      const mediaFrames = await page.locator("[data-media-id]").evaluateAll((elements) => elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { id: element.getAttribute("data-media-id"), width: rect.width, height: rect.height };
      }));
      for (const media of mediaFrames) {
        expect(media.width, `${route} ${media.id} width`).toBeGreaterThan(100);
        expect(media.height, `${route} ${media.id} height`).toBeGreaterThan(100);
      }
      expect(errors, `${route} page errors`).toEqual([]);
      page.removeAllListeners("pageerror");
    }
  });
}

test("custom 404 reflows at every required viewport", async ({ page }) => {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    const response = await page.goto("/phase-4-missing-route", { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(404);
    await expect(page.locator("main#main-content h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width + 1);
  }
});

test("responsive navigation is operable and exposes a clear open state", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator("details").filter({ has: page.getByText("Menu", { exact: true }) });
  await expect(menu).not.toHaveAttribute("open", "");
  await menu.locator("summary").click();
  await expect(menu).toHaveAttribute("open", "");
  await expect(menu.getByRole("link", { name: "Plan a stay" })).toBeVisible();
  await menu.locator("summary").press("Enter");
  await expect(menu).not.toHaveAttribute("open", "");
  await page.setViewportSize({ width: 1366, height: 768 });
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  await expect(page.locator("details")).toBeHidden();
});

test("tablet introductions stack before editorial columns become compressed", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/stays");
  const intro = page.locator("main > header").first();
  const columns = await intro.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
  expect(columns).toBe(1);
});

test("320 CSS-pixel reflow and representative 200/400 percent equivalents retain content", async ({ page }) => {
  for (const width of [720, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/stays", "/stays/shore-pavilion", "/accessibility", "/plan-your-stay"]) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const result = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, text: document.querySelector("main")?.textContent?.trim().length ?? 0 }));
      expect(result.scroll, `${route} at ${width}px`).toBeLessThanOrEqual(result.client + 1);
      expect(result.text).toBeGreaterThan(120);
    }
  }
});

test("WCAG text-spacing overrides preserve content and reflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  for (const route of ["/", "/policies", "/plan-your-stay"]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "* { letter-spacing: .12em !important; word-spacing: .16em !important; } p, li, dd { line-height: 2 !important; } p { margin-bottom: 2em !important; }" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
    await expect(page.locator("main#main-content h1")).toBeVisible();
  }
});

test("forced-colors retains landmarks, controls, and focus indicators", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/accessibility");
  await page.locator("summary").focus();
  await expect(page.locator("summary")).toBeFocused();
  expect(await page.locator("summary").evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
  await expect(page.locator("main#main-content")).toContainText("natural barriers");
});

test("representative Phase 4 routes have no serious automated axe findings", async ({ page }) => {
  for (const route of ["/", "/stays", "/stays/shore-pavilion", "/destination", "/accessibility", "/plan-your-stay"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), route).toEqual([]);
  }
});
