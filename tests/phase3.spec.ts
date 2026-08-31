import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/stays",
  "/stays/grove-pavilion",
  "/stays/shore-pavilion",
  "/stays/pool-villa",
  "/stays/family-pool-villa",
  "/stays/dalisara-house",
  "/dining",
  "/wellness",
  "/experiences",
  "/destination",
  "/getting-here",
  "/about",
  "/accessibility",
  "/faq",
  "/policies",
  "/contact",
  "/privacy",
  "/project-note",
  "/plan-your-stay",
] as const;

const viewports = [
  { name: "360x800", width: 360, height: 800 },
  { name: "390x844", width: 390, height: 844 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
] as const;

for (const viewport of viewports) {
  test(`all major routes pass structural validation at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize(viewport);

    for (const route of routes) {
      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];
      const onPageError = (error: Error) => pageErrors.push(error.message);
      const onConsole = (message: { type(): string; text(): string }) => {
        if (message.type() === "error") consoleErrors.push(message.text());
      };
      page.on("pageerror", onPageError);
      page.on("console", onConsole);

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `${route} status`).toBe(200);
      await expect(page.locator("main#main-content"), `${route} main landmark`).toHaveCount(1);
      await expect(page.locator("h1"), `${route} one h1`).toHaveCount(1);
      await expect(page.locator("h1"), `${route} readable h1`).toBeVisible();
      await expect(page.getByRole("link", { name: "Skip to main content" }), `${route} skip link`).toHaveCount(1);
      await expect(page.locator('nav[aria-label="Primary navigation"], nav[aria-label="Mobile navigation"]').first(), `${route} navigation structure`).toBeAttached();
      if (viewport.width <= 980) {
        await expect(page.locator("summary", { hasText: "Menu" }), `${route} mobile menu control`).toBeVisible();
      } else {
        await expect(page.getByRole("navigation", { name: "Primary navigation" }), `${route} desktop navigation`).toBeVisible();
      }

      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
        mainText: document.querySelector("main")?.textContent?.trim().length ?? 0,
      }));
      expect(dimensions.documentWidth, `${route} horizontal overflow`).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
      expect(dimensions.mainText, `${route} essential content`).toBeGreaterThan(120);
      expect(pageErrors, `${route} page errors`).toEqual([]);
      expect(consoleErrors, `${route} console errors`).toEqual([]);

      page.off("pageerror", onPageError);
      page.off("console", onConsole);
    }
  });
}

test("representative routes have no automatically detectable serious accessibility violations", async ({ page }) => {
  const representativeRoutes = ["/", "/stays", "/dining", "/wellness", "/experiences", "/destination", "/about", "/plan-your-stay"];
  for (const route of representativeRoutes) {
    await page.goto(route, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).analyze();
    const blockers = results.violations.filter((violation) => ["critical", "serious"].includes(violation.impact ?? ""));
    expect(blockers, `${route} serious/critical axe violations`).toEqual([]);
  }
});

test("core static content remains available without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  for (const route of ["/", "/stays", "/stays/shore-pavilion", "/accessibility", "/plan-your-stay"]) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("main#main-content")).toContainText(/Dalisara|stay|access|coast|decision/i);
    await expect(page.getByRole("link", { name: "Dalisara home" })).toBeVisible();
  }
  await context.close();
});

test("keyboard focus enters through the skip link and stays visible", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.keyboard.press(testInfo.project.name === "webkit" ? "Alt+Tab" : "Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  const outlineStyle = await skipLink.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(outlineStyle).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("native mobile navigation and text-spacing overrides preserve access and reflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/accessibility");
  const menu = page.locator("details").filter({ has: page.locator("summary", { hasText: "Menu" }) });
  await menu.locator("summary").click();
  await expect(menu.getByRole("link", { name: "Stays" })).toBeVisible();
  await page.addStyleTag({ content: "* { letter-spacing: .12em !important; word-spacing: .16em !important; } p, li { line-height: 2 !important; }" });
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
  await expect(page.locator("main#main-content")).toContainText("natural barriers");
});

test("reduced-motion users receive a motion-free baseline", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/");
  const motion = await page.evaluate(() => ({
    animations: document.getAnimations().length,
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
  }));
  expect(motion).toEqual({ animations: 0, reduced: true });
  await context.close();
});

test("fictional indexing and schema boundary is present", async ({ page }) => {
  for (const route of ["/", "/stays", "/plan-your-stay"]) {
    await page.goto(route);
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");
    expect(robots).toContain("follow");
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
  }
});

test("self-hosted fonts load and representative glyphs render", async ({ page }) => {
  await page.goto("/stays/shore-pavilion", { waitUntil: "networkidle" });
  const fontStatus = await page.evaluate(async () => {
    await document.fonts.ready;
    return {
      manrope: document.fonts.check('16px "Manrope"', "₱32,000 · 64 m² — 3:00 PM"),
      newsreader: document.fonts.check('48px "Newsreader"', "Dalisara — coast"),
      status: document.fonts.status,
    };
  });
  expect(fontStatus).toEqual({ manrope: true, newsreader: true, status: "loaded" });
});

test("all internal links resolve and unknown routes use the custom 404", async ({ page, request }) => {
  const hrefs = new Set<string>();

  for (const route of routes) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const links = await page.locator('a[href^="/"]').evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href")).filter((href): href is string => Boolean(href)),
    );
    links.forEach((href) => hrefs.add(href.split("#")[0] || "/"));
  }

  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), `${href} internal link`).toBe(200);
  }

  const missingResponse = await page.goto("/this-route-does-not-exist", { waitUntil: "domcontentloaded" });
  expect(missingResponse?.status()).toBe(404);
  await expect(page.locator("main#main-content h1")).toHaveText("This part of the coast is not on the map.");
});

test("major discovery routes use unique lead imagery", async ({ page }) => {
  const expectedLeads = new Map([
    ["/", "DAL-P3-001"],
    ["/stays", "DAL-P3-007"],
    ["/dining", "DAL-P3-003"],
    ["/wellness", "DAL-P3-006"],
    ["/experiences", "DAL-P3-008"],
    ["/destination", "DAL-P3-009"],
    ["/about", "DAL-P3-010"],
  ]);
  const observed: string[] = [];
  for (const [route, expected] of expectedLeads) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const lead = await page.locator("main figure[data-media-id]").first().getAttribute("data-media-id");
    expect(lead, `${route} lead image`).toBe(expected);
    observed.push(lead ?? "");
  }
  expect(new Set(observed).size).toBe(expectedLeads.size);
});

test("public hospitality surfaces exclude internal project vocabulary and defensive headings", async ({ page }) => {
  const publicRoutes = ["/", "/stays", "/dining", "/wellness", "/experiences", "/destination", "/about", "/plan-your-stay"];
  const internalTerms = /phase [1-5]|static composition|\bimplementation\b|\barchitecture\b|\bfixture\b|validation image|representative (validation|selection|stay)|test asset|technical proposal|owner approval|future (implementation|functionality)|simulated journey|\bcodex\b|canonical source/i;
  const defensiveHeading = /^(no\b|without\b)|, not\b|—not\b/i;
  for (const route of publicRoutes) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const text = await page.locator("main#main-content").innerText();
    expect(text, `${route} internal vocabulary`).not.toMatch(internalTerms);
    const headings = await page.locator("main h1, main h2").allTextContents();
    expect(headings.filter((heading) => defensiveHeading.test(heading.trim())), `${route} defensive headings`).toEqual([]);
  }
});

test("representative compositions survive neutral provenance-aware media placeholders", async ({ page }, testInfo) => {
  const captures = ["/", "/stays", "/stays/shore-pavilion", "/dining", "/destination"];
  await page.setViewportSize({ width: 1440, height: 900 });

  for (const route of captures) {
    await page.goto(route, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: `
      figure[data-media-id] { display: grid !important; place-items: center; background: #e8e1d5 !important; }
      figure[data-media-id] img { visibility: hidden !important; }
      figure[data-media-id]::after { content: attr(data-media-id) " · representative media placeholder"; padding: 24px; color: #586760; font: 600 13px/1.5 Arial, sans-serif; letter-spacing: .06em; text-align: center; text-transform: uppercase; }
    ` });
    await expect(page.locator("h1")).toBeVisible();
    const composition = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
      media: Array.from(document.querySelectorAll<HTMLElement>("figure[data-media-id]")).map((frame) => ({
        width: frame.getBoundingClientRect().width,
        height: frame.getBoundingClientRect().height,
      })),
      sectionHeadings: document.querySelectorAll("main h2").length,
    }));
    expect(composition.documentWidth).toBeLessThanOrEqual(composition.viewportWidth + 1);
    expect(composition.sectionHeadings).toBeGreaterThan(0);
    expect(composition.media.length).toBeGreaterThan(0);
    expect(composition.media.every((frame) => frame.width > 180 && frame.height > 120)).toBe(true);
    if (testInfo.project.name === "chromium") {
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({ path: testInfo.outputPath(`placeholders/${slug}.png`), fullPage: true });
    }
  }
});

test("representative screenshots render at wide and narrow review conditions", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Chromium captures are the retained visual-review baseline.");
  const captureSets = [
    { viewport: { name: "wide", width: 1440, height: 900 }, captures: ["/", "/stays", "/dining", "/wellness", "/experiences", "/destination", "/about", "/plan-your-stay"] },
    { viewport: { name: "narrow", width: 390, height: 844 }, captures: ["/", "/destination", "/plan-your-stay"] },
  ] as const;
  for (const { viewport, captures } of captureSets) {
    await page.setViewportSize(viewport);
    for (const route of captures) {
      await page.goto(route, { waitUntil: "networkidle" });
      const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let position = viewport.height; position < pageHeight; position += Math.max(480, viewport.height - 120)) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), position);
        await page.waitForTimeout(35);
      }
      await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({ path: testInfo.outputPath(`screenshots/${viewport.name}-${slug}.png`), fullPage: true });
    }
  }
});
