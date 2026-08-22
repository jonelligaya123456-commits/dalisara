import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";

test("normal motion is finite, purposeful, and route-specific", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const homeMotion = await page.locator("h1#arrival-title").evaluate((element) => {
    const style = getComputedStyle(element);
    return { name: style.animationName, duration: style.animationDuration, iterations: style.animationIterationCount };
  });
  expect(homeMotion.name).toMatch(/editorial-settle-y$/);
  expect(homeMotion.duration).toBe("0.72s");
  expect(homeMotion.iterations).toBe("1");

  await page.goto("/stays");
  expect(await page.locator("main h1").evaluate((element) => getComputedStyle(element).animationName)).toBe("none");

  await page.goto("/experiences");
  const experienceMotion = await page.locator("main > header").evaluate((element) =>
    Array.from(element.children).map((child) => getComputedStyle(child).animationName),
  );
  expect(experienceMotion[0]).toMatch(/editorial-settle-y$/);
  expect(experienceMotion[1]).toMatch(/editorial-settle-x$/);

  await page.goto(`/stays?${canonicalQuery}`);
  expect(await page.locator('[aria-labelledby="results-title"]').evaluate((element) =>
    getComputedStyle(element).animationName,
  )).toMatch(/state-enter$/);
});

test("reduced motion removes travel and state animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["/", "/experiences", "/stays/shore-pavilion", `/stays?${canonicalQuery}`]) {
    await page.goto(route);
    const motion = await page.locator("main").evaluate((main) => Array.from(main.querySelectorAll("*"))
      .map((element) => {
        const style = getComputedStyle(element);
        const longestTransition = Math.max(...style.transitionDuration.split(",").map((duration) => parseFloat(duration)));
        return { animation: style.animationName, longestTransition };
      })
      .filter((value) => value.animation !== "none" || value.longestTransition > .00001));
    expect(motion, route).toEqual([]);
  }
});

test("animation-off leaves discovery complete and booking immediately usable", async ({ page }) => {
  const disableMotion = "*, *::before, *::after { animation: none !important; transition: none !important; }";
  for (const route of ["/", "/dining", "/experiences", "/destination", "/about"]) {
    await page.goto(route);
    await page.addStyleTag({ content: disableMotion });
    await expect(page.locator("main#main-content h1"), route).toBeVisible();
    const hiddenContent = await page.locator("main section, main header, main [data-media-id]").evaluateAll((elements) =>
      elements.filter((element) => {
        const style = getComputedStyle(element);
        return style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0;
      }).length,
    );
    expect(hiddenContent, route).toBe(0);
  }

  await page.goto(`/stays?${canonicalQuery}`);
  await page.addStyleTag({ content: disableMotion });
  await page.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await page.getByLabel("San Vicente pickup", { exact: false }).check();
  await expect(page.getByLabel("Booking summary")).toContainText("₱130,500");
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await page.getByRole("button", { name: "Review this stay" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toBeFocused();
});

test("JavaScript-disabled discovery keeps rendered content and navigation", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();
  try {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "The coast, at a slower measure." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Find your place to stay" })).toBeVisible();
    await page.getByRole("link", { name: "Dining", exact: true }).click();
    await expect(page.getByRole("heading", { name: "The coast, gathered around a table." })).toBeVisible();
    await expect(page.getByText("Filipino coastal cooking, clearly expressed.")).toBeVisible();
  } finally {
    await context.close();
  }
});

test("responsive motion preserves reflow and touch-first controls", async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ["/", "/stays", "/stays/shore-pavilion", "/experiences", "/destination", "/about", "/plan-your-stay"]) {
      await page.goto(route);
      const geometry = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
      expect(geometry.scroll, `${route} at ${viewport.width}px`).toBeLessThanOrEqual(geometry.client + 1);
      await expect(page.locator("main#main-content h1"), route).toBeVisible();
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator("details").filter({ has: page.getByText("Menu", { exact: true }) });
  await menu.locator("summary").click();
  await expect(menu.getByRole("link", { name: "Plan a stay" })).toBeVisible();
});

test("motion routes keep accessibility, local requests, and clean runtime state", async ({ page }) => {
  const errors: string[] = [];
  const origins = new Set<string>();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => origins.add(new URL(request.url()).origin));

  for (const route of ["/", "/experiences", "/stays/shore-pavilion", `/stays?${canonicalQuery}`, "/plan-your-stay"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), route).toEqual([]);
  }

  expect(errors).toEqual([]);
  expect(origins).toEqual(new Set(["http://127.0.0.1:3100"]));
});
