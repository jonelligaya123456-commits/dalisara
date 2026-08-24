import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { accommodations, formatPeso } from "../content/accommodations";
import { accessibilitySections } from "../content/accessibility";
import { mediaAssets } from "../content/media";

const wave2Stays = accommodations.filter(({ slug }) => [
  "grove-pavilion",
  "pool-villa",
  "family-pool-villa",
  "dalisara-house",
].includes(slug));
const baseURL = "http://127.0.0.1:3100";

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth, `page-level overflow: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.clientWidth + 1);
}

async function expectCoreDecisionAvailable(page: Page, name: string) {
  await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
  const action = page.getByRole("link", { name: "See the static planning preview" });
  await action.scrollIntoViewIfNeeded();
  await expect(action).toBeVisible();
  await expect(action).toHaveAttribute("href", "/plan-your-stay");
}

for (const stay of wave2Stays) {
  test(`${stay.name} renders its authoritative accommodation and pricing contract`, async ({ page }) => {
    const response = await page.goto(`/stays/${stay.slug}`);
    expect(response?.status(), stay.slug).toBe(200);
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1, name: stay.name })).toHaveCount(1);

    const main = page.locator("main#main-content");
    await expect(main).toContainText(stay.role);
    await expect(main).toContainText(stay.summary);
    await expect(main).toContainText(stay.story);
    await expect(main).toContainText(stay.location);
    await expect(main).toContainText(`${stay.size} m² plus outdoor space`);
    await expect(main).toContainText(stay.standardOccupancy);
    await expect(main).toContainText(stay.maximumOccupancy);
    await expect(main).toContainText(stay.outlook);

    for (const fact of [...stay.bedding, ...stay.bath, ...stay.outdoor, ...stay.amenities]) {
      await expect(main).toContainText(fact);
    }
    if (stay.accessibility) {
      await expect(main).toContainText(stay.accessibility);
      await expect(main).toContainText("Specific features, stated plainly.");
    } else {
      await expect(main).toContainText(accessibilitySections[0].body);
    }
    if (stay.slug === "pool-villa") {
      await expect(main).toContainText(accessibilitySections[3].details[0]);
    }

    for (const rate of Object.values(stay.rates)) {
      await expect(main.getByText(formatPeso(rate), { exact: true })).toHaveCount(1);
    }
    await expect(main.locator(`[data-media-id='${mediaAssets[stay.imageKey].id}']`)).toHaveCount(1);
    await expect(main.getByRole("link", { name: "See the static planning preview" })).toHaveAttribute("href", "/plan-your-stay");
    await expect(main.getByRole("link", { name: "Rates and policies" })).toHaveAttribute("href", "/policies");
    await expect(main.getByRole("link", { name: "All accommodations" })).toHaveAttribute("href", "/stays");
  });
}

for (const viewport of [
  { width: 1440, height: 900, label: "desktop" },
  { width: 390, height: 844, label: "mobile" },
]) {
  test(`each route establishes product identity in the ${viewport.label} first viewport`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const stay of wave2Stays) {
      await page.goto(`/stays/${stay.slug}`);
      const opening = page.locator("[data-first-view]");
      const title = opening.getByRole("heading", { level: 1, name: stay.name });
      await expect(opening).toBeVisible();
      await expect(title).toBeVisible();
      await expect(opening).toContainText(stay.summary);

      const geometry = await opening.evaluate((element) => {
        const title = element.querySelector("h1")!;
        const openingBox = element.getBoundingClientRect();
        const titleBox = title.getBoundingClientRect();
        return {
          openingTop: openingBox.top,
          openingBottom: openingBox.bottom,
          titleTop: titleBox.top,
          titleBottom: titleBox.bottom,
          viewportHeight: window.innerHeight,
        };
      });
      expect(geometry.openingTop).toBeLessThan(geometry.viewportHeight);
      expect(geometry.openingBottom).toBeGreaterThan(0);
      expect(geometry.titleTop).toBeLessThan(geometry.viewportHeight);
      expect(geometry.titleBottom).toBeGreaterThan(0);

      if (stay.slug === "grove-pavilion" || stay.slug === "pool-villa") {
        await expect(opening.locator("[data-accommodation-media]")).toBeInViewport();
      }
      if (stay.slug === "family-pool-villa") {
        await expect(opening).toContainText("Two proper bedrooms, shared living space, and a private family pool within planted separation.");
      }
      if (stay.slug === "dalisara-house") {
        await expect(opening.getByText("186", { exact: true })).toBeVisible();
      }
      await expectNoHorizontalOverflow(page);
    }
  });
}

test("Wave 2 compositions do not clone Shore or expose internal governance language", async ({ page }) => {
  const prohibited = /T1|T3|T4|IMMERSE|RELATE|ORIENT|User Question|Composition Responsibility|Proof Requirement|visual thesis|route intensity|Phase 10D/i;
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    await expect(page.locator("[data-shore-opening], [class*='jumpNav'], [class*='sequence']")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "The roofline arrives before the view." })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "The final aperture is weather, water, and distance." })).toHaveCount(0);
    expect(await page.locator("main#main-content").innerText()).not.toMatch(prohibited);
    expect(await page.locator("main#main-content").getAttribute("class")).not.toContain("undefined");
  }
});

test("mobile identity sections use four distinct route-specific spatial contracts", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  const contracts = [
    { slug: "grove-pavilion", composition: "contained" },
    { slug: "pool-villa", composition: "waterline" },
    { slug: "family-pool-villa", composition: "shared" },
    { slug: "dalisara-house", composition: "scale" },
  ] as const;

  for (const contract of contracts) {
    await page.goto(`/stays/${contract.slug}`);
    const story = page.locator("[data-accommodation-story]");
    await story.scrollIntoViewIfNeeded();
    await expect(story).toHaveAttribute("data-story-composition", contract.composition);
    await expectNoHorizontalOverflow(page);

    if (contract.composition === "contained") {
      const box = await story.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThan(20);
      expect(box!.width).toBeLessThan(360);
    }

    if (contract.composition === "waterline") {
      const border = await story.locator("div").first().evaluate((element) => getComputedStyle(element).borderBottomWidth);
      expect(Number.parseFloat(border)).toBeGreaterThanOrEqual(4);
    }

    if (contract.composition === "shared") {
      await expect(story.locator("dl")).toBeVisible();
      const columns = await story.locator("dl").evaluate((element) => getComputedStyle(element).gridTemplateColumns);
      expect(columns.split(" ")).toHaveLength(2);
    }

    if (contract.composition === "scale") {
      await expect(story.getByText("186", { exact: true })).toBeVisible();
      const columns = await story.evaluate((element) => getComputedStyle(element).gridTemplateColumns);
      expect(columns.split(" ")).toHaveLength(2);
    }
  }
});

test("semantic headings, identifiers, facts, and rates remain structurally legible", async ({ page }) => {
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    const semantics = await page.locator("main#main-content").evaluate((main) => {
      const headings = Array.from(main.querySelectorAll("h1,h2,h3")).map((heading) => Number(heading.tagName.slice(1)));
      const ids = Array.from(document.querySelectorAll("[id]")).map((element) => element.id);
      const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
      return {
        headings,
        duplicateIds,
        definitionLists: main.querySelectorAll("dl").length,
        terms: main.querySelectorAll("dt").length,
        definitions: main.querySelectorAll("dd").length,
      };
    });
    expect(semantics.headings[0]).toBe(1);
    expect(semantics.headings.filter((level) => level === 1)).toHaveLength(1);
    for (let index = 1; index < semantics.headings.length; index += 1) {
      expect(semantics.headings[index] - semantics.headings[index - 1]).toBeLessThanOrEqual(1);
    }
    expect(semantics.duplicateIds).toEqual([]);
    expect(semantics.definitionLists).toBeGreaterThanOrEqual(3);
    expect(semantics.terms).toBe(semantics.definitions);
  }
});

for (const viewport of [
  { width: 320, height: 900, label: "320px reflow" },
  { width: 390, height: 844, label: "mobile" },
  { width: 720, height: 900, label: "200%-equivalent reflow" },
  { width: 768, height: 1024, label: "tablet" },
  { width: 1440, height: 900, label: "desktop" },
]) {
  test(`all routes retain readable decisions and no overflow at ${viewport.label}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const stay of wave2Stays) {
      await page.goto(`/stays/${stay.slug}`);
      await expectCoreDecisionAvailable(page, stay.name);
      await expect(page.locator("[data-accommodation-rates]")).toBeVisible();
      await expectNoHorizontalOverflow(page);
    }
  });
}

test("WCAG text-spacing overrides preserve 320px reflow and every decision action", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    await page.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" });
    await expectCoreDecisionAvailable(page, stay.name);
    await expectNoHorizontalOverflow(page);
  }
});

test("all route states have no serious or critical automated accessibility findings", async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    for (const stay of wave2Stays) {
      await page.goto(`/stays/${stay.slug}`);
      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.filter(({ impact }) => impact === "serious" || impact === "critical"),
        `${stay.slug} at ${viewport.width}x${viewport.height}`,
      ).toEqual([]);
    }
  }
});

test("keyboard, focus, and decision links remain operable", async ({ page, browserName }) => {
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect.poll(() => page.evaluate(() => location.hash)).toBe("#main-content");
    await expect(page.locator("main#main-content")).toBeInViewport();
    await expect(page.locator("main#main-content [tabindex]:not([tabindex='0'])")).toHaveCount(0);

    const action = page.getByRole("link", { name: "See the static planning preview" });
    await action.scrollIntoViewIfNeeded();
    await action.focus();
    await expect(action).toBeFocused();
    const focusStyle = await action.evaluate((element) => {
      const style = getComputedStyle(element);
      return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
    });
    expect(focusStyle.outlineStyle).not.toBe("none");
    expect(Number.parseFloat(focusStyle.outlineWidth)).toBeGreaterThanOrEqual(2);
  }
});

test("coarse-pointer mobile actions meet target sizing and do not depend on hover or drag", async ({ browser }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = await context.newPage();
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    const links = page.locator("main#main-content a");
    for (let index = 0; index < await links.count(); index += 1) {
      const link = links.nth(index);
      await link.scrollIntoViewIfNeeded();
      const box = await link.boundingBox();
      expect(box, `${stay.slug} link ${index}`).not.toBeNull();
      expect(box!.height, `${stay.slug} link ${index}`).toBeGreaterThanOrEqual(44);
    }
    await expect(page.locator("main#main-content [draggable='true']")).toHaveCount(0);
  }
  await context.close();
});

test("reduced-motion and animation-off baselines retain all essential content", async ({ browser }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    const activeMotion = await page.locator("[data-first-view], [data-first-view] *").evaluateAll((nodes) => nodes.filter((node) => {
      const style = getComputedStyle(node);
      return style.animationName !== "none" && Number.parseFloat(style.animationDuration) > 0.01;
    }).length);
    expect(activeMotion).toBe(0);
    await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" });
    await expectCoreDecisionAvailable(page, stay.name);
    await expect(page.locator("[data-accommodation-rates]")).toContainText(formatPeso(stay.rates.green));
  }
  await context.close();
});

test("server-rendered core content remains complete with JavaScript disabled", async ({ browser }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    await expectCoreDecisionAvailable(page, stay.name);
    await expect(page.locator("[data-accommodation-decision]")).toContainText(stay.maximumOccupancy);
  }
  await context.close();
});

test("forced colors retains facts, focus, and actions", async ({ browser }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, forcedColors: "active" });
  const page = await context.newPage();
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    await expectCoreDecisionAvailable(page, stay.name);
    await expect(page.locator("[data-accommodation-decision]")).toContainText(`${stay.size} m² plus outdoor space`);
    const action = page.getByRole("link", { name: "See the static planning preview" });
    await action.focus();
    const focus = await action.evaluate((element) => {
      const style = getComputedStyle(element);
      return { outlineStyle: style.outlineStyle, outlineWidth: Number.parseFloat(style.outlineWidth) };
    });
    expect(focus.outlineStyle).not.toBe("none");
    expect(focus.outlineWidth).toBeGreaterThanOrEqual(2);
    await expectNoHorizontalOverflow(page);
  }
  await context.close();
});

test("image failure never hides product truth, rates, or the booking action", async ({ page }) => {
  await page.route("**/_next/image*", (route) => route.abort());
  for (const stay of wave2Stays) {
    await page.goto(`/stays/${stay.slug}`);
    await expectCoreDecisionAvailable(page, stay.name);
    await expect(page.locator("[data-accommodation-rates]")).toContainText(formatPeso(stay.rates.green));
    await expect(page.locator("[data-accommodation-decision]")).toContainText(stay.maximumOccupancy);
  }
});

test("image alternatives preserve asset truth and do not relabel proxy media", async ({ page }) => {
  await page.goto("/stays/grove-pavilion");
  await expect(page.getByAltText("Two guests walk along a wet grove path toward a pale opening at the coast.")).toHaveCount(1);

  await page.goto("/stays/pool-villa");
  await expect(page.getByAltText("A low-roof pool villa sits within dense rain-washed planting around a modest private plunge pool.")).toHaveCount(1);

  for (const route of ["/stays/family-pool-villa", "/stays/dalisara-house"]) {
    await page.goto(route);
    await expect(page.locator("[data-accommodation-media] img[alt='']")).toHaveCount(1);
    await expect(page.locator("[data-accommodation-media] img:not([alt])")).toHaveCount(0);
  }
});

test("all routes keep a clean same-origin runtime and request boundary", async ({ browser }) => {
  for (const stay of wave2Stays) {
    const context = await browser.newContext({ baseURL });
    const page = await context.newPage();
    const errors: string[] = [];
    const failures: string[] = [];
    const external: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("response", (response) => { if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`); });
    page.on("request", (request) => { if (new URL(request.url()).origin !== "http://127.0.0.1:3100") external.push(request.url()); });
    await page.goto(`/stays/${stay.slug}`, { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "See the static planning preview" }).scrollIntoViewIfNeeded();
    expect(errors, stay.slug).toEqual([]);
    expect(failures, stay.slug).toEqual([]);
    expect(external, stay.slug).toEqual([]);
    await context.close();
  }
});

test("the accommodation planning action reaches the unchanged transaction entry", async ({ page }) => {
  await page.goto("/stays/grove-pavilion");
  await page.getByRole("link", { name: "See the static planning preview" }).click();
  await expect(page).toHaveURL(/\/plan-your-stay$/);
  await expect(page.getByRole("heading", { level: 1, name: "From a clear choice to one complete review." })).toBeVisible();
});
