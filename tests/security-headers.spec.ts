import { expect, test, type Page } from "@playwright/test";

const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const expectedPolicy = new Map([
  ["default-src", ["'self'"]],
  ["script-src", ["'self'", "'unsafe-inline'"]],
  ["script-src-attr", ["'none'"]],
  ["style-src", ["'self'", "'unsafe-inline'"]],
  ["img-src", ["'self'"]],
  ["font-src", ["'self'"]],
  ["connect-src", ["'self'"]],
  ["media-src", ["'none'"]],
  ["worker-src", ["'none'"]],
  ["frame-src", ["'none'"]],
  ["child-src", ["'none'"]],
  ["object-src", ["'none'"]],
  ["base-uri", ["'self'"]],
  ["form-action", ["'self'"]],
  ["frame-ancestors", ["'self'"]],
  ["manifest-src", ["'none'"]],
]);

function parsePolicy(value: string) {
  return new Map(value.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
    const [directive, ...sources] = part.split(/\s+/);
    return [directive, sources] as const;
  }));
}

async function installRuntimeMonitor(page: Page) {
  const violations: Array<Record<string, string>> = [];
  const errors: string[] = [];
  const externalRequests: string[] = [];
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      console.error(`CSP violation: ${event.effectiveDirective} blocked ${event.blockedURI}`);
    });
  });
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (!request.url().startsWith("http://127.0.0.1:3100")) externalRequests.push(request.url());
  });
  page.on("console", (message) => {
    if (message.text().startsWith("CSP violation:")) violations.push({ message: message.text() });
  });
  return { violations, errors, externalRequests };
}

test("enforced CSP and security headers match the approved static policy", async ({ request }) => {
  for (const route of ["/", "/stays", "/contact", "/privacy", "/plan-your-stay", "/robots.txt"]) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
    const headers = response.headers();
    expect(headers["content-security-policy-report-only"], route).toBeUndefined();
    expect(headers["content-security-policy"], route).toBeTruthy();
    expect(parsePolicy(headers["content-security-policy"]), route).toEqual(expectedPolicy);
    expect(headers["content-security-policy"], route).not.toContain("'unsafe-eval'");
    expect(headers["content-security-policy"], route).not.toContain("*");
    expect(headers["content-security-policy"], route).not.toContain("upgrade-insecure-requests");
    expect(headers["x-content-type-options"], route).toBe("nosniff");
    expect(headers["referrer-policy"], route).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"], route).toBe("browsing-topics=(), camera=(), geolocation=(), microphone=(), payment=(), usb=()");
    expect(headers["x-frame-options"], route).toBeUndefined();
    expect(headers["x-powered-by"], route).toBeUndefined();
  }
  for (const route of ["/phase-10b", "/phase-10b/home", "/phase-10b/stays", "/phase-10b/shore-pavilion"]) {
    expect((await request.get(route)).status(), route).toBe(404);
  }
});

test("enforced CSP preserves the booking runtime without the Zod eval probe", async ({ page }) => {
  const monitor = await installRuntimeMonitor(page);
  await page.goto(`/stays?${canonicalQuery}`);
  const shore = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Shore Pavilion" }) });
  await expect(shore).toContainText("₱128,000 accommodation for 4 nights");
  await shore.getByRole("button", { name: "Select Shore Pavilion" }).click();
  await page.getByLabel("Puerto Princesa private transfer", { exact: false }).check();
  await expect(page.getByLabel("Booking summary")).toContainText("₱137,500");
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await page.getByRole("button", { name: "Review this stay" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Enter the lead guest's full name.");
  await page.getByLabel("Lead guest full name Required").fill("Synthetic CSP Guest");
  await page.getByLabel("Email Required").fill("csp.synthetic@example.invalid");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await expect(page.getByRole("heading", { name: "One clear view before simulation." })).toBeVisible();
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await expect(page.getByRole("heading", { name: "The stay has been shaped—not reserved." })).toBeVisible();
  expect(monitor.violations).toEqual([]);
  expect(monitor.errors).toEqual([]);
  expect(monitor.externalRequests).toEqual([]);
});
