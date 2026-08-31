import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const utilityRoutes = ["/accessibility", "/faq", "/policies", "/contact", "/privacy", "/project-note"] as const;
const viewports = [
  { width: 320, height: 720 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
] as const;

async function expectNoOverflow(page: Page, label: string) {
  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.scrollWidth, label).toBeLessThanOrEqual(dimensions.clientWidth + 1);
}

test("Wave 4 utility routes resolve with truthful metadata and distinct structures", async ({ page }) => {
  const headings = new Set<string>();
  for (const route of utilityRoutes) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.locator("main h1")).toHaveCount(1);
    const heading = await page.locator("main h1").innerText();
    expect(headings.has(heading), `${route} distinct h1`).toBe(false);
    headings.add(heading);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex.*follow|follow.*noindex/i);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /fictional/i);
  }
});

test("Wave 4 utility routes reflow at every required viewport", async ({ page }) => {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const route of utilityRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("main h1"), `${route} ${viewport.width}`).toBeVisible();
      await expectNoOverflow(page, `${route} ${viewport.width}x${viewport.height}`);
      await expect(page.locator("footer")).toBeAttached();
    }
  }
});

test("FAQ uses native keyboard-operable disclosures without custom runtime", async ({ page }) => {
  await page.goto("/faq");
  const details = page.locator("main details").first();
  const summary = details.locator("summary");
  await expect(details).not.toHaveAttribute("open", "");
  await summary.focus();
  await expect(summary).toBeFocused();
  await summary.press("Enter");
  await expect(details).toHaveAttribute("open", "");
  await expect(details).toContainText("Check-in is at 3:00 PM");
  await summary.press("Space");
  await expect(details).not.toHaveAttribute("open", "");
  await expect(page.locator("main script")).toHaveCount(0);
});

test("accessibility and policy facts preserve approved canon", async ({ page }) => {
  await page.goto("/accessibility");
  await expect(page.getByRole("main")).toContainText("Accessible Grove and Family configurations");
  await expect(page.getByRole("main")).toContainText("fixed pool lift or equivalent dependable entry solution");
  await expect(page.getByRole("main")).toContainText("Soft sand and sea entry remain natural barriers");
  await expect(page.getByRole("main")).toContainText("Standard transfer vehicles are not automatically described as wheelchair-accessible");

  await page.goto("/policies");
  const main = page.getByRole("main");
  await expect(main).toContainText("Green Season check-ins require two nights");
  await expect(main).toContainText("₱2,500 per chargeable child per night");
  await expect(main).toContainText("15% accommodation discount");
  await expect(main).toContainText("14 calendar days before resort-local check-in");
  await expect(main).toContainText("₱13,500 one way");
  await expect(main).toContainText("No inventory is queried, no reservation is created, and no payment is processed");
});

test("Privacy and Project Note state the actual data and consequence boundaries", async ({ page }) => {
  await page.goto("/privacy");
  const privacy = page.getByRole("main");
  await expect(privacy).toContainText("Local form controls only");
  await expect(privacy).toContainText("The application does not use localStorage");
  await expect(privacy).toContainText("sessionStorage");
  await expect(privacy).toContainText("No contact or booking field is submitted");
  await expect(privacy).toContainText("No analytics, advertising, external error reporting");

  await page.goto("/project-note");
  const note = page.getByRole("main");
  await expect(note).toContainText("Dalisara is a fictional hospitality project");
  await expect(note).toContainText("No real inventory is queried or held");
  await expect(note).toContainText("No real reservation is created");
  await expect(note).toContainText("No payment is requested or processed");
  await expect(note).toContainText("No hotel enquiry is delivered");
  await expect(note).not.toContainText(/Wave 4|T1|T2|T3|T4|owner gate|Codex|visual constitution/i);
});

test("Contact validates accessibly and completes without network, URL, logs, or storage", async ({ page }) => {
  const consoleMessages: string[] = [];
  page.on("console", (message) => consoleMessages.push(message.text()));
  await page.goto("/contact", { waitUntil: "networkidle" });
  const form = page.locator("form");
  await expect(form).not.toHaveAttribute("action");
  await expect(form.locator("[name]")).toHaveCount(0);
  await page.getByRole("button", { name: "Complete local demonstration" }).click();
  const alert = page.getByRole("main").getByRole("alert");
  await expect(alert).toBeFocused();
  await expect(page.getByLabel("Full name *")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel("Email *")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByLabel("Planning topic *")).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel("Full name *").fill("Wave Four Guest");
  await page.getByLabel("Email *").fill("wave4@example.test");
  await page.getByLabel("Planning topic *").selectOption("access");
  await page.getByLabel("Planning note").fill("Synthetic accessibility planning question.");

  for (const control of [
    page.getByLabel("Full name *"),
    page.getByLabel("Email *"),
    page.getByLabel("Planning topic *"),
    page.getByRole("button", { name: "Complete local demonstration" }),
  ]) {
    const box = await control.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
  }

  const before = await page.evaluate(() => ({
    url: location.href,
    session: { ...sessionStorage },
    local: { ...localStorage },
  }));
  const submissionRequests: string[] = [];
  const requestListener = (request: { url(): string }) => submissionRequests.push(request.url());
  page.on("request", requestListener);
  await page.getByRole("button", { name: "Complete local demonstration" }).click();
  await expect(page.getByRole("heading", { name: "Your planning note stayed in this browser." })).toBeFocused();
  await expect(page.getByRole("main")).toContainText("No message was sent or saved");
  await page.waitForTimeout(150);
  page.off("request", requestListener);

  const after = await page.evaluate(() => ({
    url: location.href,
    session: { ...sessionStorage },
    local: { ...localStorage },
  }));
  expect(submissionRequests).toEqual([]);
  expect(after).toEqual(before);
  expect(consoleMessages.join(" ")).not.toContain("Wave Four Guest");
  expect(consoleMessages.join(" ")).not.toContain("wave4@example.test");
  expect(consoleMessages.join(" ")).not.toContain("Synthetic accessibility planning question");

  await page.getByRole("button", { name: "Start the demonstration again" }).click();
  await expect(page.getByRole("heading", { name: "Prepare a planning question." })).toBeFocused();
  await expect(page.getByLabel("Full name *")).toHaveValue("");
});

test("Wave 4 automated accessibility, text spacing, forced colors, and reduced motion pass", async ({ page }) => {
  for (const route of utilityRoutes) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route, { waitUntil: "networkidle" });
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), route).toEqual([]);
  }

  await page.setViewportSize({ width: 320, height: 720 });
  for (const route of utilityRoutes) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "* { letter-spacing: .12em !important; word-spacing: .16em !important; } p, li, dd { line-height: 2 !important; } p { margin-bottom: 2em !important; }" });
    await expectNoOverflow(page, `${route} text spacing`);
  }

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  const button = page.getByRole("button", { name: "Complete local demonstration" });
  await button.focus();
  await expect(button).toBeFocused();
  expect(await button.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
  const reducedMotion = await page.evaluate(() => ({
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    durations: document.getAnimations().map((animation) => Number(animation.effect?.getComputedTiming().duration ?? 0)),
  }));
  expect(reducedMotion.reduced).toBe(true);
  expect(reducedMotion.durations.every((duration) => duration <= 1)).toBe(true);
});

test("Contact remains inert without JavaScript and never serializes entered fields", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/contact", { waitUntil: "domcontentloaded" });
  await expect(page.locator("form")).toBeVisible();
  await expect(page.locator("form [name]")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Complete local demonstration" })).toBeDisabled();
  await expect(page.getByRole("main")).toContainText("no message will be sent to an operating resort or external service");
  await context.close();
});
