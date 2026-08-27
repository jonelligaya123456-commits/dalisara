import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { diningVenues, wellnessSpaces } from "../content/hospitality";
import { accessStatus, destinationFacts, transferOptions } from "../content/planning";

const routes = ["/about", "/destination", "/dining", "/wellness", "/getting-here"] as const;

async function expectNoOverflow(page: Page) {
  const size = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(size.scroll, `page overflow: ${JSON.stringify(size)}`).toBeLessThanOrEqual(size.client + 1);
}

test("Wave 3 openings establish five distinct place and hospitality questions", async ({ page }) => {
  const openings = [
    ["/about", "Space, time, and a long horizon."],
    ["/destination", "A long coast, reached with intention."],
    ["/dining", "The coast, gathered around a table."],
    ["/wellness", "Room to restore the day."],
    ["/getting-here", "The longer journey, made clearer."],
  ] as const;
  for (const [route, heading] of openings) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toHaveCount(1);
  }
});

test("Our Place preserves the complete A-I internal property canon and a linear alternative", async ({ page }) => {
  await page.goto("/about");
  const zones = ["Arrival Grove", "Grove Quarter", "Family Garden", "Social Heart", "Shore Line", "Pool Villa Garden", "Quiet North", "Dalisara Houses", "Service Edge"];
  for (const zone of zones) await expect(page.getByText(zone, { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Read the property from arrival to coast" })).toBeVisible();
  await expect(page.getByText("It is not to scale and does not show a real address, parcel, road alignment, or coordinate.")).toBeVisible();
  expect(await page.locator("main").innerText()).not.toMatch(/latitude|longitude|cadastral|survey bearing|title number/i);
});

test("Our Place presents experiential path-and-node topology rather than bounded plan compartments", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/about");
  const zones = page.locator("ol[aria-label='Property map zones'] > li");
  await expect(zones).toHaveCount(9);
  const presentation = await zones.evaluateAll((items) => items.map((item) => {
    const marker = item.querySelector("span");
    const itemStyle = getComputedStyle(item);
    const markerStyle = marker ? getComputedStyle(marker) : null;
    return {
      border: itemStyle.borderTopWidth,
      background: itemStyle.backgroundColor,
      markerRadius: markerStyle?.borderRadius,
    };
  }));
  expect(presentation.every(({ border, background, markerRadius }) => border === "0px" && background === "rgba(0, 0, 0, 0)" && markerRadius === "50%")).toBe(true);
  await expect(page.locator("div[class*='routeTrace'] i")).toHaveCount(4);
});

test("Destination keeps regional facts and atmospheric imagery truthfully separated", async ({ page }) => {
  await page.goto("/destination");
  await expect(page.getByText("An atmospheric coastal study, not a photograph of a specific San Vicente location.")).toBeVisible();
  for (const fact of destinationFacts) {
    await expect(page.getByRole("heading", { name: fact.title })).toBeVisible();
    await expect(page.getByText(fact.body)).toBeVisible();
  }
  await expect(page.getByText(/approximately 14.7-kilometre length/)).toBeVisible();
});

test("Dining renders the canonical four-part programme without unsupported hospitality claims", async ({ page }) => {
  await page.goto("/dining");
  for (const venue of diningVenues) {
    const item = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: venue.name }) });
    await expect(item).toContainText(venue.description);
    for (const hours of venue.hours) await expect(item).toContainText(hours);
    await expect(item).toContainText(venue.note);
  }
  await expect(page.getByText("Breakfast is included in every stay.").first()).toBeVisible();
  expect(await page.locator("main").innerText()).not.toMatch(/Michelin|farm-to-table|private beach dining|24-hour|DJ|nightclub/i);
});

test("Dining opens as a horizontal food-led field distinct from Destination", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/dining");
  const diningImage = await page.locator("header figure").boundingBox();
  expect(diningImage?.width).toBeGreaterThanOrEqual(1400);
  expect(diningImage?.y).toBeLessThan(900);

  await page.goto("/destination");
  const destinationImage = await page.locator("header figure").boundingBox();
  expect(destinationImage?.width).toBeLessThan(1100);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/dining");
  const mobileImage = await page.locator("header figure").boundingBox();
  const mobileHeading = await page.getByRole("heading", { level: 1 }).boundingBox();
  expect(mobileImage?.y).toBeLessThan(mobileHeading?.y ?? 0);
  expect(mobileImage?.y).toBeLessThan(844);
});

test("Wellness keeps its modest facilities and avoids prohibited outcome claims", async ({ page }) => {
  await page.goto("/wellness");
  await expect(page.getByText("Four treatment rooms sit around a calm lounge and sheltered garden court.")).toBeVisible();
  await expect(page.getByText("Daily · 9:00 AM–8:00 PM")).toBeVisible();
  for (const space of wellnessSpaces) {
    const item = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: space.name }) });
    await expect(item).toContainText(space.detail);
  }
  expect(await page.locator("main").innerText()).not.toMatch(/chakra|detox|healing|hormone|longevity|traditional Filipino healing|personal trainer/i);
});

test("Getting Here separates verified regional planning from the fictional final approach", async ({ page }) => {
  await page.goto("/getting-here");
  await expect(page.getByText(`Travel context reviewed ${accessStatus.reviewed}`)).toBeVisible();
  await expect(page.getByText(accessStatus.air)).toBeVisible();
  await expect(page.getByText(accessStatus.gateway)).toBeVisible();
  await expect(page.getByText(accessStatus.road)).toBeVisible();
  for (const option of transferOptions) {
    const item = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: option.title }) });
    await expect(item).toContainText(option.price);
    await expect(item).toContainText(option.detail);
  }
  expect(await page.locator("main").innerText()).not.toMatch(/Dalisara (?:latitude|longitude|coordinates?|street address|map pin)/i);
  await expect(page.locator("iframe, canvas, [data-map-vendor]")).toHaveCount(0);
});

for (const viewport of [{ width: 320, height: 720 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }]) {
  test(`Wave 3 reflows without page overflow at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const route of routes) {
      await page.goto(route);
      await expectNoOverflow(page);
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toBeVisible();
      const box = await h1.boundingBox();
      expect(box?.x).toBeGreaterThanOrEqual(0);
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(viewport.width + 1);
    }
  });
}

test("Wave 3 keeps readable reflow under WCAG text spacing overrides", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const route of routes) {
    await page.goto(route);
    await page.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" });
    await expectNoOverflow(page);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("Wave 3 has no serious or critical axe findings", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter(({ impact }) => impact === "serious" || impact === "critical"), route).toEqual([]);
  }
});

test("Wave 3 remains composed with reduced motion and forced colors", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", forcedColors: "active", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoOverflow(page);
  }
  await context.close();
});

test("Wave 3 exposes no internal route-mode or implementation language", async ({ page }) => {
  const prohibited = /User Question|Composition Responsibility|Proof Requirement|visual thesis|route intensity|Phase 10D|Wave 3|T1 IMMERSE|T2 RHYTHM|T3 RELATE|T4 ORIENT/i;
  for (const route of routes) {
    await page.goto(route);
    expect(await page.locator("main").innerText()).not.toMatch(prohibited);
  }
});

test("Wave 3 runtime is clean and loads no third-party application resources", async ({ page }) => {
  const errors: string[] = [];
  const external: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => { if (!request.url().startsWith("http://127.0.0.1:3100")) external.push(request.url()); });
  for (const route of routes) await page.goto(route);
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

test("Wave 3 metadata does not assert a real operating hotel", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const structuredData = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(structuredData.join(" ")).not.toMatch(/LodgingBusiness|AggregateRating|Hotel|streetAddress|latitude|longitude/i);
  }
});
