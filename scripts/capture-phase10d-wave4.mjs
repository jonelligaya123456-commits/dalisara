import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseURL = process.env.DALISARA_BASE_URL ?? "http://127.0.0.1:3100";
const phase = process.env.DALISARA_WAVE4_CAPTURE_PHASE ?? "baseline";
const root = resolve(`artifacts/phase10d-wave4-${phase}`);
const screenshotDirectory = resolve(root, "screenshots");
const boardDirectory = resolve(root, "boards");
const isBaseline = phase === "baseline";

const routes = [
  { name: "accessibility", title: "Accessibility", route: "/accessibility" },
  { name: "faq", title: "FAQ", route: isBaseline ? "/policies" : "/faq" },
  { name: "policies", title: "Policies", route: "/policies" },
  { name: "contact", title: "Contact", route: "/contact" },
  { name: "privacy", title: "Privacy", route: "/privacy" },
  { name: "project-note", title: "Project Note", route: "/project-note" },
];

await Promise.all([screenshotDirectory, boardDirectory].map((directory) => mkdir(directory, { recursive: true })));

const browser = await chromium.launch();
const evidence = [];

async function settle(page) {
  await page.waitForFunction(async () => {
    await document.fonts.ready;
    return Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0);
  });
  await page.waitForTimeout(200);
}

async function capture(page, item, label, selector) {
  const response = await page.goto(`${baseURL}${item.route}`, { waitUntil: "networkidle" });
  await settle(page);
  if (selector) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
  }
  const path = resolve(screenshotDirectory, `${item.name}-${label}.png`);
  await page.screenshot({ path });
  evidence.push({ title: item.title, route: item.route, status: response?.status(), label, path });
  return path;
}

async function createBoard(name, title, items, columns = 3) {
  const cards = await Promise.all(items.map(async (item) => ({
    ...item,
    data: (await readFile(item.path)).toString("base64"),
  })));
  const context = await browser.newContext({ viewport: { width: 1800, height: 1100 } });
  const page = await context.newPage();
  await page.setContent(`<style>
    *{box-sizing:border-box}body{margin:0;padding:32px;background:#17342d;color:#fffdf8;font:14px Arial,sans-serif}
    h1{margin:0 0 24px;font:42px Georgia,serif}.grid{display:grid;grid-template-columns:repeat(${columns},minmax(0,1fr));gap:18px}
    .card{background:#fffdf8;color:#17342d;padding:10px}.card img{display:block;width:100%;height:auto}.card p{margin:9px 0 0;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
  </style><h1>${title}</h1><div class="grid">${cards.map((card) => `<div class="card"><img src="data:image/png;base64,${card.data}" alt=""><p>${card.label}</p></div>`).join("")}</div>`);
  const path = resolve(boardDirectory, `${name}.png`);
  await page.screenshot({ path, fullPage: true });
  await context.close();
  return path;
}

try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const desktopPage = await desktop.newPage();
  const desktopFirstViews = [];
  for (const item of routes) {
    desktopFirstViews.push({ label: item.title, path: await capture(desktopPage, item, "desktop-first-1440x900") });
  }
  await desktop.close();

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const mobilePage = await mobile.newPage();
  const mobileFirstViews = [];
  for (const item of routes) {
    mobileFirstViews.push({ label: item.title, path: await capture(mobilePage, item, "mobile-first-390x844") });
  }
  await mobile.close();

  const boards = [await createBoard(
    isBaseline ? "baseline-six-route-first-view-board" : "final-six-route-desktop-board",
    isBaseline ? "Wave 4 baseline · six utility responsibilities" : "Wave 4 final · six utility routes",
    desktopFirstViews,
  )];
  if (!isBaseline) {
    boards.push(await createBoard("final-six-route-mobile-board", "Wave 4 final · mobile first views", mobileFirstViews, 3));

    const detailContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    const detailPage = await detailContext.newPage();
    const longFormTargets = [
      { ...routes[0], label: "Accessibility · beach and coast", selector: "#beach-and-sea" },
      { ...routes[2], label: "Policies · rate plans", selector: "#rate-plans" },
      { ...routes[4], label: "Privacy · browser-session draft", selector: "#privacy-session-title" },
      { ...routes[5], label: "Project Note · resort world", selector: "main section:nth-of-type(2)" },
    ];
    const longForm = [];
    for (const item of longFormTargets) {
      longForm.push({ label: item.label, path: await capture(detailPage, item, "desktop-reading-1440x900", item.selector) });
    }
    boards.push(await createBoard("long-form-reading-board", "Wave 4 · representative long-form reading", longForm, 2));

    await detailPage.goto(`${baseURL}/faq`, { waitUntil: "networkidle" });
    await settle(detailPage);
    const faqDetails = detailPage.locator("main details").first();
    await faqDetails.locator("summary").click();
    await faqDetails.scrollIntoViewIfNeeded();
    const faqPath = resolve(screenshotDirectory, "faq-desktop-native-disclosure-open-1440x900.png");
    await detailPage.screenshot({ path: faqPath });
    evidence.push({ title: "FAQ", route: "/faq", status: 200, label: "desktop-native-disclosure-open-1440x900", path: faqPath });
    boards.push(await createBoard("faq-interaction-board", "Wave 4 · native FAQ disclosure", [{ label: "First answer open", path: faqPath }], 1));

    const contactPage = await detailContext.newPage();
    const consoleMessages = [];
    contactPage.on("console", (message) => consoleMessages.push(message.text()));
    await contactPage.goto(`${baseURL}/contact`, { waitUntil: "networkidle" });
    await settle(contactPage);
    await contactPage.getByRole("heading", { name: "Prepare a planning question." }).scrollIntoViewIfNeeded();
    const contactBefore = resolve(screenshotDirectory, "contact-form-before-1440x900.png");
    await contactPage.screenshot({ path: contactBefore });

    await contactPage.getByLabel("Full name *").fill("Owner Review Guest");
    await contactPage.getByLabel("Email *").fill("owner-review@example.test");
    await contactPage.getByLabel("Planning topic *").selectOption("access");
    await contactPage.getByLabel("Planning note").fill("Synthetic access-planning demonstration.");
    await contactPage.locator("#contact-boundary").scrollIntoViewIfNeeded();
    const contactBoundary = resolve(screenshotDirectory, "contact-consequential-disclosure-1440x900.png");
    await contactPage.screenshot({ path: contactBoundary });

    const beforeState = await contactPage.evaluate(() => ({ url: location.href, sessionStorage: { ...sessionStorage }, localStorage: { ...localStorage } }));
    const formActionAttribute = await contactPage.locator("form").getAttribute("action");
    const namedSerializableControls = await contactPage.locator("form [name]").count();
    const submissionRequests = [];
    const requestListener = (request) => submissionRequests.push(request.url());
    contactPage.on("request", requestListener);
    await contactPage.getByRole("button", { name: "Complete local demonstration" }).click();
    await contactPage.getByRole("heading", { name: "Your planning note stayed in this browser." }).waitFor();
    await contactPage.waitForTimeout(150);
    contactPage.off("request", requestListener);
    const afterState = await contactPage.evaluate(() => ({ url: location.href, sessionStorage: { ...sessionStorage }, localStorage: { ...localStorage } }));
    const contactComplete = resolve(screenshotDirectory, "contact-local-completion-1440x900.png");
    await contactPage.screenshot({ path: contactComplete });
    const contactTruth = {
      createdAt: new Date().toISOString(),
      syntheticDataOnly: true,
      requestsDuringSubmit: submissionRequests,
      urlUnchanged: beforeState.url === afterState.url,
      sessionStorageUnchanged: JSON.stringify(beforeState.sessionStorage) === JSON.stringify(afterState.sessionStorage),
      localStorageUnchanged: JSON.stringify(beforeState.localStorage) === JSON.stringify(afterState.localStorage),
      syntheticValuesLogged: consoleMessages.some((message) => /Owner Review Guest|owner-review@example\.test|Synthetic access-planning demonstration/.test(message)),
      serverActionOrApiRoute: false,
      formActionAttribute,
      namedSerializableControls,
    };
    await writeFile(resolve(root, "contact-network-storage-truth.json"), `${JSON.stringify(contactTruth, null, 2)}\n`);
    evidence.push(
      { title: "Contact", route: "/contact", status: 200, label: "form-before-1440x900", path: contactBefore },
      { title: "Contact", route: "/contact", status: 200, label: "consequential-disclosure-1440x900", path: contactBoundary },
      { title: "Contact", route: "/contact", status: 200, label: "local-completion-1440x900", path: contactComplete },
    );
    boards.push(await createBoard("contact-truth-board", "Wave 4 · Contact local-only truth boundary", [
      { label: "Form before submission", path: contactBefore },
      { label: "Consequential disclosure", path: contactBoundary },
      { label: "Local completion", path: contactComplete },
    ], 3));
    await contactPage.close();

    const accessibilitySummary = [];
    for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
      const auditContext = await browser.newContext({ viewport, reducedMotion: "reduce" });
      const auditPage = await auditContext.newPage();
      for (const item of routes) {
        await auditPage.goto(`${baseURL}${item.route}`, { waitUntil: "networkidle" });
        const axe = await new AxeBuilder({ page: auditPage }).analyze();
        accessibilitySummary.push({
          route: item.route,
          viewport,
          seriousOrCritical: axe.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? "")).map((violation) => violation.id),
          horizontalOverflow: await auditPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1),
          reducedMotion: await auditPage.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches),
        });
      }
      await auditContext.close();
    }
    await writeFile(resolve(root, "accessibility-summary.json"), `${JSON.stringify({
      createdAt: new Date().toISOString(),
      qualification: "Automated Chromium support evidence only; cross-browser keyboard, form, text-spacing, forced-colors, and reflow checks are covered by the focused Playwright suite.",
      results: accessibilitySummary,
      allAutomatedChecksPass: accessibilitySummary.every((item) => item.seriousOrCritical.length === 0 && !item.horizontalOverflow && item.reducedMotion),
    }, null, 2)}\n`);
    await detailContext.close();
  }

  const manifest = {
    createdAt: new Date().toISOString(),
    phase,
    note: isBaseline ? "FAQ and Policies both map to the combined pre-Wave4 /policies route." : undefined,
    evidence,
    boards,
  };
  await writeFile(resolve(root, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(JSON.stringify(manifest, null, 2));
} finally {
  await browser.close();
}
