import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const label = process.env.DALISARA_MEASUREMENT_LABEL ?? "final";
const outputDirectory = resolve("artifacts/phase8-release-readiness/performance");
const canonicalQuery = "checkIn=2026-10-12&checkOut=2026-10-16&adults=2&children=0&infants=0";
const viewport = { width: 390, height: 844 };
const sessionKey = "dalisara.booking-draft";
const baseDraft = {
  version: 2,
  search: { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 },
  selectedAccommodation: "shore-pavilion",
  selectedRatePlan: "flexible",
  selectedTransfer: "puerto-princesa-private",
  step: "configure",
};
const routes = [
  { name: "Home", route: "/", routeClass: "discovery" },
  { name: "Stays listing", route: "/stays", routeClass: "discovery" },
  { name: "Shore Pavilion detail", route: "/stays/shore-pavilion", routeClass: "discovery" },
  { name: "Policies", route: "/policies", routeClass: "discovery" },
  { name: "Availability results", route: `/stays?${canonicalQuery}`, routeClass: "discovery" },
  { name: "Configure", route: `/plan-your-stay?${canonicalQuery}`, routeClass: "booking", draft: baseDraft },
  { name: "Guest Details", route: `/plan-your-stay?${canonicalQuery}`, routeClass: "booking", draft: { ...baseDraft, step: "guest-details" } },
  { name: "Confirmation recovery", route: "/plan-your-stay/confirmation", routeClass: "booking" },
];

function metricsScript() {
  window.__phase8Metrics = { cls: 0, lcp: null, longTasks: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) window.__phase8Metrics.cls += entry.value;
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    const entry = list.getEntries().at(-1);
    if (entry) {
      window.__phase8Metrics.lcp = {
        milliseconds: entry.startTime,
        url: entry.url || null,
        element: entry.element
          ? `${entry.element.tagName.toLowerCase()}${entry.element.id ? `#${entry.element.id}` : ""}`
          : null,
        text: entry.element?.textContent?.trim().slice(0, 160) || null,
        size: entry.size,
        loadTime: entry.loadTime,
        renderTime: entry.renderTime,
      };
    }
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    window.__phase8Metrics.longTasks.push(...list.getEntries().map((entry) => entry.duration));
  }).observe({ type: "longtask", buffered: true });
}

const browser = await chromium.launch();
const results = [];
let interactionDeferred;
try {
  for (const route of routes) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    const client = await context.newCDPSession(page);
    await client.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.addInitScript(metricsScript);
    if (route.draft) {
      await page.addInitScript(({ key, value }) => sessionStorage.setItem(key, value), {
        key: sessionKey,
        value: JSON.stringify(route.draft),
      });
    }
    await page.goto(`${baseURL}${route.route}`, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    results.push(await page.evaluate(({ routeName, routeClass }) => {
      const navigation = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource");
      const initial = resources.filter((entry) => entry.startTime <= navigation.loadEventEnd);
      const background = resources.filter((entry) => entry.startTime > navigation.loadEventEnd);
      const sum = (entries) => entries.reduce((total, entry) => total + entry.transferSize, 0);
      const matching = (kind) => initial.filter((entry) => kind === "font"
        ? /\.woff2(?:\?|$)/.test(entry.name)
        : kind === "css"
          ? /\.css(?:\?|$)/.test(entry.name)
          : kind === "js"
            ? /\.js(?:\?|$)/.test(entry.name)
            : entry.initiatorType === "img" || entry.name.includes("/_next/image?"));
      const clientJs = matching("js");
      const images = matching("image");
      const thirdPartyJs = clientJs.filter((entry) => new URL(entry.name).origin !== location.origin);
      const observed = window.__phase8Metrics;
      return {
        route: routeName,
        routeClass,
        initialTransferBytes: (navigation.transferSize ?? 0) + sum(initial),
        automaticBackgroundTransferBytes: sum(background),
        interactionDeferredTransferBytes: null,
        clientJsTransferBytes: sum(clientJs),
        cssTransferBytes: sum(matching("css")),
        fontTransferBytes: sum(matching("font")),
        initialImageTransferBytes: sum(images),
        largestInitialImageTransferBytes: Math.max(0, ...images.map((entry) => entry.transferSize)),
        requestCount: initial.length + 1,
        originCount: new Set([location.origin, ...resources.map((entry) => new URL(entry.name).origin)]).size,
        thirdPartyJsTransferBytes: sum(thirdPartyJs),
        lcp: observed.lcp,
        cls: Number(observed.cls.toFixed(4)),
        totalBlockingTimeMilliseconds: Math.round(observed.longTasks.reduce(
          (total, duration) => total + Math.max(0, duration - 50),
          0,
        )),
        origins: [...new Set(resources.map((entry) => new URL(entry.name).origin))],
        contentEncodings: performance.getEntriesByType("resource").map((entry) => entry.name).length > 0
          ? "Browser transferSize (compressed wire transfer including headers where reported)"
          : "No resource entries",
      };
    }, { routeName: route.name, routeClass: route.routeClass }));
    await context.close();
  }

  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);
  await client.send("Network.setCacheDisabled", { cacheDisabled: true });
  await page.addInitScript(({ key, value }) => sessionStorage.setItem(key, value), {
    key: sessionKey,
    value: JSON.stringify(baseDraft),
  });
  await page.goto(`${baseURL}/plan-your-stay?${canonicalQuery}`, { waitUntil: "load" });
  const cutoff = await page.evaluate(() => performance.now());
  await page.getByRole("button", { name: "Continue to guest details" }).click();
  await page.getByLabel("Lead guest full name Required").fill("Phase Eight Measurement Guest");
  await page.getByLabel("Email Required").fill("measurement@example.test");
  await page.getByRole("button", { name: "Review this stay" }).click();
  await page.getByRole("button", { name: "Complete simulated booking" }).click();
  await page.waitForTimeout(200);
  interactionDeferred = await page.evaluate((interactionStart) => {
    const entries = performance.getEntriesByType("resource").filter((entry) => entry.startTime > interactionStart);
    const sum = (filtered) => filtered.reduce((total, entry) => total + entry.transferSize, 0);
    const js = entries.filter((entry) => /\.js(?:\?|$)/.test(entry.name));
    const css = entries.filter((entry) => /\.css(?:\?|$)/.test(entry.name));
    return {
      journey: "Configure → Guest Details → Review → Simulated Confirmation",
      transferBytes: sum(entries),
      clientJsTransferBytes: sum(js),
      cssTransferBytes: sum(css),
      requestCount: entries.length,
      origins: [...new Set(entries.map((entry) => new URL(entry.name).origin))],
    };
  }, cutoff);
  await context.close();
} finally {
  await browser.close();
}

const report = {
  label,
  measuredAt: new Date().toISOString(),
  methodology: {
    build: "Local Next.js production build",
    browser: "Playwright Chromium",
    viewport,
    cache: "Fresh browser context and Network.setCacheDisabled for every route",
    transfer: "PerformanceResourceTiming transferSize: compressed network bytes as delivered by the production server",
    separation: "Initial resources end at navigation loadEventEnd; automatic background resources are reported separately; no interaction-deferred resources are charged to initial ceilings",
    observationWindowMilliseconds: 1200,
    runCount: 1,
  },
  budgets: {
    discoveryInitialTransferBytes: 1572864,
    discoveryClientJsTransferBytes: 153600,
    bookingInitialTransferBytes: 1048576,
    bookingClientJsTransferBytes: 225280,
    discoveryLcpImageBytes: 358400,
    bookingLcpImageBytes: 256000,
    fontTransferBytes: 163840,
    thirdPartyJsTransferBytes: 0,
  },
  interactionDeferred,
  results,
};

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, `${label}-route-budget.json`), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
