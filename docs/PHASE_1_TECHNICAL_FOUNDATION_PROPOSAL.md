# Dalisara Phase 1 Technical Foundation

**Status:** **APPROVED — PHASE 1 TECHNICAL FOUNDATION**

**Prepared:** 22 August 2026

**Approval date:** 22 August 2026

**Scope:** Approved Phase 1 technical direction, tradeoffs, optional-vendor position, security/data boundary, SEO/indexing policy, and initial performance budgets

**Authority:** `docs/RESORT_PROJECT_CONSTITUTION.md`, `docs/DALISARA_IDENTITY_RESEARCH.md`, and `docs/DALISARA_FOUNDATION_BRIEF.md`

This is an approved decision document, not an implementation specification. It governs architecture direction, rendering, state, content storage, booking-domain separation, validation/forms, testing, vendors, security/data handling, SEO/indexing, and initial performance budgets.

This approval does not authorize application initialization, dependency installation, exact package/version selection, vendor setup, visual design, Phase 2 work, hosting selection, deployment-mode selection, static export, implementation, deployment, or publication.

---

# 1. Decision Summary

## Approved direction

Use a **TypeScript, static-first Next.js App Router application** with:

- statically generated or prerendered editorial and accommodation routes;
- Server Components by default for content that does not need browser interaction;
- small Client Component boundaries for availability, configuration, forms, and booking progression;
- repository-local, typed, build-validated content rather than a CMS;
- no database, reservation server, payment integration, account system, or public application API;
- deterministic local availability fixtures kept separate from approved canon;
- pure, presentation-independent booking and pricing domain modules;
- URL state only for non-sensitive, shareable search criteria;
- versioned `sessionStorage` only for a non-sensitive booking draft, with guest details excluded;
- schema validation through approved Zod;
- native React form behavior first, with React Hook Form authorized only for the multi-field guest-details step if measured complexity justifies it;
- Vitest for domain-unit tests and Playwright plus axe for browser journeys and automated accessibility support;
- no analytics, CMS, external map, image CDN, error-monitoring, email, CRM, reservation, or payment vendor at initial implementation.

## Why this is the approved fit

Dalisara is mostly an editorial, image-led, multi-route site with one substantial but entirely simulated transactional journey. It needs crawlable content, route-specific metadata, strong image handling, and selective interactivity without a real backend. Next.js can statically render Server and Client Components while keeping Server Components out of the client JavaScript bundle, and it has integrated routing, metadata, font, and image facilities. That combination serves the exact project with less integration work than a separate SPA/prerender stack and with less cross-framework state complexity than an Astro-plus-React booking island.

This direction is owner-approved. Exact framework, React, and package versions remain deferred until implementation is separately authorized.

---

# 2. Requirements Derived from the Approved Product Foundation

The architecture must support only requirements created by the approved Dalisara product:

- editorial discovery routes for Home, Stays, Dining, Wellness, Experiences, Destination, Getting Here, About, Accessibility, FAQ/Policies, and trust/boundary content;
- five accommodation detail routes driven by one approved accommodation model;
- a local illustrated property map and regional orientation without false Dalisara coordinates;
- high image volume with responsive art direction and deliberate crops;
- accurate route metadata while avoiding hotel, offer, review, rating, address, availability, or local-business assertions that imply a real operating resort;
- simulated availability using deterministic, category-level fictional fixtures;
- deterministic occupancy, bedding, date, season, minimum-stay, pricing, discount, deposit, cancellation, and add-on rules;
- one accommodation per simulated reservation;
- shareable non-sensitive availability criteria where useful;
- a multi-step journey from search through simulated confirmation;
- minimal guest-detail forms that do not transmit or durably retain personal information;
- separate Privacy and Project Note / Concept Disclosure responsibilities;
- a non-delivering Contact / Reservations path;
- WCAG 2.2 AA-oriented semantics, focus management, keyboard behavior, status announcements, errors, and reduced motion;
- independent responsive art direction at the approved viewport baseline;
- current Chromium, Firefox, and WebKit/Safari coverage where practical;
- strict performance constraints for an image-led experience;
- unit, browser-journey, accessibility, visual-regression, metadata, route-status, and performance verification;
- possible future content editing without making a CMS a current requirement.

The following do not create technical requirements now: real inventory, accounts, payments, reservation persistence, a database, live weather, tide data, analytics, CRM, email delivery, a public API, WebGL, video, or a third-party property map.

---

# 3. Architecture Options

## Option A — Next.js App Router + TypeScript, static-first

### Benefits

- Prerendered content routes and route-specific metadata fit the approved editorial route set.
- Server Components allow content-heavy pages to ship without corresponding client JavaScript by default.
- Client Components can isolate the booking journey and genuinely interactive controls.
- Integrated image, font, routing, error/not-found, sitemap, robots, and metadata capabilities reduce assembly work.
- React provides a mature ecosystem for accessible interaction and complex form/state behavior.
- The same repository can support static content today and narrowly introduced server behavior later only if separately approved.

### Drawbacks

- The App Router and server/client boundary require discipline; careless use of client components can inflate JavaScript.
- Built-in image optimization behavior depends on deployment mode. A fully static export may need a custom image pipeline or compatible loader.
- Framework caching and rendering concepts are more numerous than this static-first product strictly needs.
- Deployment portability is good but not completely identical across every host when framework-specific image or runtime features are used.

### Complexity and maintainability

Moderate initial framework complexity, but one language, one component model, one routing system, and no backend keep the project understandable. Clear import boundaries between content, domain rules, and presentation are essential.

### Accessibility implications

No framework guarantees accessibility. Server-rendered semantic HTML is a good baseline; client transitions, dialogs, calendars, errors, and step changes still require explicit focus and announcement behavior.

### Performance implications

Strong if Server Components remain the default and client boundaries are narrow. Poor client-boundary discipline, excessive prefetching, large image payloads, or optional motion could erase the advantage.

### Testability

Pure TypeScript domain rules can be tested independently. React UI and complete routes are compatible with unit/component tools and Playwright browser testing.

### Content-management implications

Typed repository-local content is direct. A CMS can be added behind an adapter later if an approved workflow requires it, without making it foundational now.

### Deployment implications

Can run on a compatible Node/serverless host or as a static export with image-pipeline tradeoffs. The host remains a separate approval decision.

### Fit for Dalisara

**Selected architecture.** It balances editorial delivery, metadata, image needs, and a substantial React booking flow without requiring a real backend.

## Option B — Astro + TypeScript with React islands for booking

### Benefits

- Static HTML is the default and JavaScript is loaded only for explicitly hydrated islands.
- Excellent natural fit for editorial and content-heavy discovery routes.
- Makes the no-JavaScript discovery baseline easy to preserve.
- Static hosting is straightforward.

### Drawbacks

- The booking journey would be a relatively large interactive island or a set of coordinated islands.
- Cross-route state, shared validation, focus behavior, and transactional navigation introduce two mental models: Astro pages plus React application state.
- The most technically demanding product surface receives less architectural simplification than the marketing pages.
- Image and metadata behavior remain capable but would need more project-specific integration decisions.

### Complexity and maintainability

Low for discovery content, moderate-to-high once the multi-step React booking flow is integrated. Team familiarity with both Astro and React becomes relevant.

### Accessibility implications

Static semantics are a strong baseline. Hydration timing and island boundaries must never delay or fragment critical booking behavior or status communication.

### Performance implications

Potentially the lowest discovery-route JavaScript. Booking performance depends on the size and hydration policy of the React island.

### Testability

Domain logic remains easy to test. Complete booking-flow tests must cross Astro/React boundaries, which is manageable but adds integration surface.

### Content-management implications

Strong repository-local content support and future CMS adapters. No CMS is required.

### Deployment implications

Very good static-hosting portability when no server adapter is used.

### Fit for Dalisara

**Strongest rejected alternative.** Astro has the stronger low/zero-JavaScript default for purely editorial content, but Dalisara's substantial multi-step React booking experience shares domain rules, validation, URL state, booking state, form behavior, accessibility behavior, route transitions, and browser tests. One Next.js/React architecture is the simpler overall application model while still supporting prerendered discovery routes and narrow client boundaries.

## Option C — Vite + React + TypeScript single-page application with prerendering added

### Benefits

- Small, direct development model for client-side application behavior.
- Straightforward pure React state and form composition.
- Broad static-host compatibility.

### Drawbacks

- Crawlable multi-route editorial content, route metadata, social previews, sitemap/robots, true 404 behavior, and initial HTML require additional routing and prerender/SSR decisions.
- A client-first default ships JavaScript to discovery routes that should not require it.
- Adding a prerender layer recreates capabilities already integrated in the other two options.
- Image transformation and responsive delivery need a separate pipeline or service.

### Complexity and maintainability

Initially simple, but complexity shifts into routing, prerendering, metadata, image handling, and deployment rewrites. That is poor complexity placement for Dalisara.

### Accessibility implications

Fully possible, but route changes and focus restoration are entirely application responsibilities, and content availability depends more heavily on JavaScript unless prerendering is made robust.

### Performance implications

Acceptable with careful splitting, but the default architecture is least aligned with static, low-JavaScript discovery.

### Testability

Strong for React and domain units; broader route and metadata behavior need additional setup.

### Content-management implications

Repository-local content is possible, but build-time content routing and future CMS preview require more custom work.

### Deployment implications

Static deployment is easy after fallback rewrites are configured, but correct route status and social/crawler behavior require special care.

### Fit for Dalisara

**Rejected.** It optimizes for a client application even though most approved routes are static editorial content.

---

# 4. Approved Architecture Direction

Option A is the approved Phase 1 technical direction:

1. **Next.js App Router and TypeScript.** Exact versions are selected only when implementation is authorized and must be current, compatible, and recorded then.
2. **Static-first rendering.** No route becomes request-time dynamic without an approved freshness, security, or user-specific requirement.
3. **Server Components by default.** Client Components are limited to actual interaction boundaries.
4. **No backend by default.** No database, public API, server action, or route handler is needed for canonical content, availability fixtures, pricing, booking, contact, or confirmation.
5. **Repository-local content.** Content is typed and validated at build/test boundaries.
6. **Pure domain core.** Date, occupancy, availability eligibility, pricing, policy, and booking transitions do not import UI or framework modules.
7. **Progressive enhancement.** Critical content and navigation render in HTML; optional motion, galleries, and map interaction never gate core use.
8. **Vendor-minimal.** Use no external operational vendor until an approved need exists.

The approved direction deliberately does not choose a hosting company, CMS, image CDN, analytics product, external map, error monitor, payment service, reservation engine, CRM, or email provider.

## Static-first is not static export

Static-first rendering is approved. A fully static-exported deployment using `output: "export"` is neither approved nor mandated.

Deployment mode remains a later implementation/deployment decision because it interacts with image optimization, hosting, caching, response headers, Content Security Policy, and infrastructure capabilities. The default Next.js image-optimization path may require compatible runtime support. If a future deployment uses `output: "export"`, it must use a separately approved custom image loader, pre-generated/build-time image pipeline, or other explicitly approved image strategy.

No image vendor or static-export configuration is approved by this Phase 1 decision.

---

# 5. Rendering and Route Strategy

## Static or prerendered

- Home and all discovery routes
- Stays listing and five accommodation detail routes
- Dining, Wellness, Experiences, Destination, Getting Here, About, Accessibility, FAQ/Policies
- Contact / Reservations explanatory surface
- Privacy and Project Note / Concept Disclosure content
- fictional property-map content and non-interactive fallback
- route metadata, sitemap, robots rules, and not-found content

These routes use repository-local content and have no freshness reason for request-time rendering.

## Client-interactive islands

- availability criteria entry and date/guest controls;
- results filtering and selection feedback;
- accommodation configuration;
- rate-plan and add-on selection;
- guest-detail form;
- review/edit interactions;
- simulated confirmation and reset;
- interactive map enhancement, if later approved in design.

The containing route still renders an understandable HTML structure and fictional-simulation boundary before hydration.

## Static booking URL-state boundary

Booking/search routes should preserve a prerendered or static route shell where appropriate. Reactive URL-derived state belongs in the smallest practical Client Component boundary. In the final Next.js implementation, `useSearchParams` may be used only inside an appropriate Suspense boundary when reactive subscription is required; `URLSearchParams` may be used directly in callbacks or event handling when reactive subscription is unnecessary.

Reading booking search criteria must not make an entire route request-time dynamic without a separately justified material requirement. Any later need for request-time dynamic rendering requires an explicit architectural review before implementation.

## No server boundary initially

Availability, pricing, confirmation, and contact remain local simulations. Introducing a server endpoint would add privacy, abuse, reliability, hosting, and testing obligations without improving the approved experience.

## Approved SEO/indexing policy

The standalone immersive Dalisara resort experience must use `noindex, follow` unless a later explicit owner decision changes that policy. The actual portfolio case-study page presenting Dalisara as a fictional design/engineering project may be indexable.

The standalone experience must still use truthful metadata. Do not emit `Hotel`, `LodgingBusiness`, real-property `Offer`, real hotel availability, `Review`, `AggregateRating`, a real Dalisara address, false Dalisara coordinates, or real local-business schema as if Dalisara were operating. General truthful website or creative-project metadata may be considered later.

Do not block the standalone `noindex` experience in `robots.txt` merely to keep it out of search; crawlers must be able to observe the `noindex` directive. Do not include standalone `noindex` Dalisara URLs in an XML sitemap intended to advertise canonical indexable portfolio URLs. The indexable portfolio case-study surface may be included in the relevant sitemap when it exists.

---

# 6. State Strategy

## URL/search parameters

Use URLs only for non-sensitive, shareable criteria:

- check-in and check-out as unambiguous date-only strings;
- adult, child aged 3–12, and infant aged 0–2 counts;
- selected accommodation category or result filter where it improves direct linking;
- optional rate-plan identifier only if sharing that state remains understandable.

Never place names, email addresses, phone numbers, free-text notes, accessibility requests, celebration information, exact child ages, or other personal guest information in a URL. If future approved canon introduces age-specific pricing within the child band, URL requirements require separate reconsideration.

Malformed, stale, or unsupported parameters must normalize to a safe recoverable state rather than crash or silently change price.

## In-memory route/application state

Use local React state and a narrowly scoped booking-draft provider for:

- selected accommodation;
- stay configuration;
- rate plan;
- add-ons and experience scheduling;
- current booking step;
- guest-form state;
- transient confirmation state.

Do not add a global state library initially. The state graph is bounded to one journey and can be represented with explicit typed transitions.

## Approved session restoration

Use a versioned `sessionStorage` record only for non-sensitive search and configuration selections so refresh/back navigation does not unexpectedly discard work. Approved behavior:

- exclude all guest details and free text;
- store a schema version;
- expose a visible restart/clear action;
- fail closed and reset when schema parsing fails;
- clear on successful simulated completion or explicit restart.

No inactivity timer, custom expiration timestamp, or arbitrary time-to-live is approved. `sessionStorage` is already session-scoped; any future expiry rule requires a separately approved product need.

## Derived state

Nights, season per night, eligibility, discount, supplement, deposit, balance, and totals remain derived from canonical inputs. Do not store competing calculated copies.

---

# 7. Form and Validation Strategy

## Approved direction

- Use native semantic form controls and browser behavior as the baseline.
- **Zod** is approved as the shared schema-validation dependency for URL criteria, stored draft state, fixture inputs, booking transitions, and appropriate form values. It provides TypeScript-first runtime validation and can keep untrusted input from being treated as valid merely because it has a compile-time type.
- Do not require a form-state library for simple search, guest-count, and add-on controls.
- **React Hook Form is conditionally authorized** for the guest-details step only if the final field count, conditional validation, and error-summary behavior make native/local state materially harder to maintain. It is not mandatory and must not be added merely to demonstrate another dependency. The implementation must still use real labels, semantic controls, explicit errors, and controlled focus behavior.

## Accessibility contract

- Every field has a persistent programmatic label.
- Errors are associated with fields and summarized accessibly where appropriate.
- Submission failure moves focus to the summary or first invalid field according to the final form structure.
- Valid values remain after validation failure.
- Paste and autocomplete remain available.
- The date solution must have complete keyboard, screen-reader, touch, unavailable-date, and focus behavior. A final calendar primitive is a later implementation decision and must not be custom-built solely for visual differentiation.

## Trust boundary

Client-side validation improves experience but does not create a real submission boundary. If any future transmission is separately approved, schemas must run again at the receiver and that change requires a new privacy/security decision.

---

# 8. Content Storage and CMS Strategy

## Recommendation

Use **repository-local structured content**:

- typed data modules or JSON-compatible records for accommodations, rates, policies, facilities, experiences, and map locations;
- Markdown for long narrative content only where it improves authoring;
- schema validation during tests/build;
- a source-status field or adjacent provenance record where real-world and fictional material must remain distinguishable;
- a content adapter boundary so storage can change later without rewriting presentation components.

## Why no CMS now

The approved product has one owner, no approved editor workflow, no localization, no live availability, no publishing team, and no need for preview or scheduled releases. A CMS would add accounts, an external processor, secrets, network failure, deployment coupling, content migration, privacy review, and operational cost without solving an approved problem.

## Revisit triggers

Reconsider a CMS only if the owner later approves a real need for non-developer editing, editorial workflow, preview, scheduled publication, localization, or provider-managed image transformation. Any CMS remains a separate vendor and data-processing approval.

---

# 9. Simulated Availability and Inventory Architecture

## Separation of authority

- Canon defines category counts: 8 Grove, 10 Shore, 6 Pool, 6 Family Pool, and 2 Dalisara Houses.
- Fixtures define demonstration availability for dates.
- Domain rules determine whether dates, stay length, occupancy, and bedding are eligible.
- Presentation displays the result but does not invent or modify availability.

## Approved conceptual model

Use a versioned local fixture adapter that accepts date-only stay criteria and returns category-level remaining units or an explicit scenario state. The same inputs and fixture version must always return the same result.

Required behavior:

- availability never exceeds canonical category inventory;
- each stay night is evaluated, and the limiting night determines category availability for the requested stay;
- occupancy and bedding compatibility are checked before a category is offered;
- base minimum stay and Festive overlay are checked before results;
- unavailable and no-result states are explicit and recoverable;
- no random, time-dependent, or network-dependent result is used;
- no “selling fast” or other false scarcity signal is derived;
- fixture version and scenario names are visible to tests, not presented as resort truth.

Exact calendars, depletion patterns, and scenario dates remain later Fixtures and are not created or approved here.

---

# 10. Booking and Pricing Domain Model

Create a framework-independent TypeScript domain layer organized by responsibility, not by page:

- date-only parsing and resort-local calendar arithmetic;
- season classification per stay night;
- stay-length and Festive-overlay eligibility;
- party age-band, occupancy, adult/child/infant, and bedding validation;
- category inventory constraints;
- nightly-rate lookup;
- child-supplement calculation;
- rate-plan eligibility and accommodation-subtotal-only discounts;
- add-on validation and totals;
- deposit, balance, cancellation-boundary, modification, no-show, and early-departure rules;
- booking-draft transition validation;
- deterministic demo-reference generation that cannot be mistaken for a real reservation identifier.

Domain requirements:

- inputs and outputs are explicit typed values;
- calendar dates are date-only values, not accidental browser-local timestamps;
- Asia/Manila governs resort policy comparisons;
- money uses integer whole pesos;
- totals reconcile exactly to displayed components;
- pure calculations do not read browser storage, the current clock, network state, or UI state implicitly;
- any “today” used by a test or scenario is injected;
- canon and fixture imports remain separate;
- UI code consumes domain results and never reimplements business rules.

No date library is approved in this foundation. Standard calendar behavior should first be represented behind a small tested adapter; a lightweight dependency may be proposed later only if native behavior cannot meet correctness and maintenance needs.

---

# 11. Testing Strategy

## Unit tests — Vitest

Prioritize pure rule coverage:

- night calculation and invalid ranges;
- season boundaries and cross-season stays;
- 19 December Festive-overlay boundary;
- occupancy and every supported/unsupported bedding combination;
- infant and child-supplement behavior;
- rate-plan eligibility, non-stacking, and discount base;
- whole-peso reconciliation;
- cancellation date `check-in minus 14 calendar days`, including 22 August / 8 August / 9 August examples;
- add-on and experience-date restrictions;
- fixture determinism and category ceilings;
- malformed URL and stored-state recovery;
- schema/version migration or reset behavior.

## Component/integration tests

Add only where browser E2E would be too slow or imprecise for a complex interactive control. Likely candidates are date selection, guest selection, price summary, validation summary, and booking-step transition behavior. Do not create broad shallow-render coverage for static content.

## End-to-end — Playwright

Cover the complete simulated journey and important recovery paths:

- search → results → select → configure → add-ons → guest details → review → confirmation;
- invalid dates, minimum-stay failure, Festive overlay, occupancy failure, unavailable/no results;
- backward editing without unexpected loss;
- refresh/session restoration and safe reset behavior;
- duplicate-completion prevention and restart;
- direct search URLs and malformed URL recovery;
- contact non-delivery boundary;
- fictional disclosure before guest details, at review, and at confirmation;
- mobile booking, keyboard operation, reduced motion, focus movement, and status announcements;
- not-found, metadata, route status, console, hydration, and network-error checks.

Use Chromium for the fastest inner loop and the approved Chromium/Firefox/WebKit matrix for release-relevant journeys. Playwright supports all three engines and mobile emulation, but a real-device spot check remains separate.

## Accessibility

- Use axe through `@axe-core/playwright` as supporting automation.
- Perform manual keyboard, focus, screen-reader spot, 200% zoom, 320 CSS-pixel reflow, touch, forced-colors/high-contrast, reduced-motion, form-error, and non-drag-alternative checks.
- Automated success is not an accessibility-completion claim.

## Visual regression

Introduce stable screenshots only after Phase 3/4 compositions are intentionally approved. Prioritize Home, Stays, one accommodation detail, Destination/Experiences, booking, confirmation, and navigation at representative desktop/tablet/mobile sizes. Review diffs; do not broadly update snapshots to hide failures.

## Engineering checks after implementation exists

Formatting, lint, strict type checking, production build, unit tests, E2E, axe, internal links/status, metadata/schema, visual regression, bundle analysis, Lighthouse, exposed-secret/dependency checks, runtime error inspection, and final diff review.

---

# 12. Optional Vendor Analysis

| Vendor/service class | Possible value | Visitor data/privacy | Performance/reliability | Approved position |
|---|---|---|---|---|
| Deployment host/CDN | Required only when publishing is authorized | Usually processes IP/request logs; exact behavior depends on host | Material effect on TTFB, caching, image behavior | **Decision deferred.** Compare only when deployment is authorized. |
| Headless CMS | Non-developer editing, preview, scheduling, localization | Stores content and user accounts; may receive build/runtime requests | Adds network, failure, secrets, and adapter cost | **Avoid initially.** Revisit only on an approved workflow need. |
| Image CDN/transformation | Responsive derivatives for a large final library | Usually receives image requests and IP/log data | Can improve image delivery but adds origin and vendor dependency | **Defer.** First assess framework/build-time image handling after asset direction exists. |
| Analytics/RUM | Field behavior and Web Vitals | Processes visitor/device/request data and may use identifiers/cookies | Adds script/network cost and privacy obligations | **Avoid initially.** Lab QA is sufficient for the portfolio build; separate explicit approval required. |
| Error monitoring | Production diagnostics | Risks collecting URLs, form values, stack/context data, and IP/device data | Adds client script and external dependency | **Avoid initially.** Reconsider only with strict scrubbing and explicit approval. |
| External map | Regional map tiles/geocoding | Sends visitor request/location context to provider | Adds heavy requests, interaction, and outage risk | **Avoid.** Use a local illustrated property map and static regional orientation. |
| Email/CRM/contact service | Real message delivery | Would process visitor contact data | Adds consequential external effect | **Prohibited by current product boundary.** |
| Reservation/payment provider | Real inventory or transaction | Processes personal/financial data | Major security, privacy, and reliability burden | **Out of scope and prohibited.** |
| External font service | Convenient font delivery | Sends visitor requests to a third party | Adds connection and layout risk | **Avoid.** Self-host only properly licensed approved font files. |

No account, service, vendor, key, or integration is authorized by this analysis.

---

# 13. Security and Data Boundary

The approved no-consequential-effect boundary should be enforced architecturally:

- no database, reservation API, payment SDK, email delivery, CRM, analytics, or account system;
- no full payment-card, passport, government-ID, password, health, or similarly sensitive fields;
- guest details exist only in current in-memory form state and are never written to URL, session storage, local storage, logs, analytics, error reports, or fixtures;
- no guest-detail values are printed to console in development or production;
- URL parameters, storage records, content, and fixtures are runtime-validated and bounded;
- confirmation is explicitly a local simulation and cannot be replayed as a real reservation;
- Contact / Reservations never submits to an operating destination;
- secrets are unnecessary initially; any later environment variable is documented by name with placeholder values only;
- dependencies are minimized, locked, reviewed for license/maintenance/security/bundle cost, and updated deliberately;
- content is rendered through safe framework defaults; no untrusted raw HTML is introduced;
- security headers and a compatible Content Security Policy are configured only after the deployment architecture is approved;
- optional media, map, motion, and gallery failures cannot block navigation, core content, or booking.

If any later proposal adds transmission, storage, tracking, or an external processor, implementation must stop for a new privacy, security, disclosure, and vendor approval.

---

# 14. Approved Performance Foundation

## A. Phase 1 initial budgets and constraints

These are provisional cross-architecture ceilings. They are meant to constrain design and technical choices before an application exists; they do not claim measured performance.

### User-experience targets

When field data eventually exists, meet the “good” Core Web Vitals thresholds at the 75th percentile, segmented for mobile and desktop:

- **LCP:** at or below 2.5 seconds;
- **INP:** at or below 200 milliseconds;
- **CLS:** at or below 0.1.

Also target **TTFB at or below 800 milliseconds** at the 75th percentile when representative field measurement exists. Field collection itself is not approved and must not be added merely to measure this.

### Repeatable lab gate

Until field data exists, measure a production build using a recorded Lighthouse mobile profile with cleared storage/cold cache. Record tool/version, machine, route, viewport, network/CPU profile, date, and five runs; use the median and retain the worst run for variance review.

Approved lab acceptance on representative routes:

- LCP at or below 2.5 seconds;
- CLS at or below 0.1;
- Total Blocking Time at or below 200 milliseconds as a lab responsiveness proxy, never mislabeled as INP;
- no unresolved critical Lighthouse performance diagnostic;
- no artificial delay, splash screen, or animation-gated content.

### Initial transfer and execution ceilings

Measure and report the following separately as compressed network transfer with a cold cache:

1. **Initial route transfer:** HTML, RSC/static route payload, CSS, shared framework/runtime JavaScript, current-route client JavaScript, fonts, images, and any other resources required to make the requested route usable.
2. **Automatic background transfer:** resources fetched without genuine user interaction after the route becomes usable, including framework prefetching, future-route payloads, speculative loading, and other automatic background requests.

The byte ceilings below govern the initial route transfer. Automatic background transfer must also be recorded as a separate value and may not be hidden, ignored, or counted as genuinely deferred. If automatic prefetching or speculative loading creates material cost, constrain or disable it for affected links or routes. Resources fetched only after a genuine user action are reported separately as deferred-interaction transfer and do not belong in either value above.

| Budget | Discovery route | Booking/transaction route | Rationale |
|---|---:|---:|---|
| Initial total transfer | ≤ 1.5 MiB | ≤ 1.0 MiB | Discovery may need one cinematic LCP image; transaction should be visually calmer and lighter. |
| Initial client JavaScript | ≤ 150 KiB | ≤ 220 KiB | Discovery should require little hydration; booking receives a larger but bounded interaction allowance. |
| LCP image transfer | ≤ 350 KiB | ≤ 250 KiB | Keeps a single art-directed hero from consuming the entire mobile loading budget. |
| Initial font transfer | ≤ 160 KiB across all routes | ≤ 160 KiB across all routes | Forces disciplined families, weights, subsetting, and self-hosting. |
| Third-party client script | 0 KiB | 0 KiB | No approved analytics, embeds, maps, chat, or operational vendor exists. |

These byte ceilings are guardrails, not guarantees of timing. Meeting them does not excuse failing LCP/INP/CLS, and a route that meets the timing targets should still remove unjustified weight. If the approved framework's measured base makes a JavaScript ceiling infeasible, the owner must review evidence and approve a revised route budget; the implementation must not silently weaken it.

### Structural constraints

- Core discovery content and navigation must be available in rendered HTML without client JavaScript.
- Exactly one intended above-the-fold LCP image receives eager/priority loading; below-fold imagery is lazy by default.
- Image dimensions/aspect ratios are reserved; responsive `sizes` must match actual layout.
- No autoplay video, WebGL, remote font, external map, analytics, or decorative third-party request is in the initial critical path.
- Motion and optional atmosphere are added only after a production baseline is recorded and must not cause a budget regression.
- Booking calculation and input feedback must not wait on a network request.
- Optional interactive systems are dynamically isolated where their cost is material.

## B. Architecture-specific route budgets to refine later

After implementation is separately authorized and a minimal production build exists—but before substantial motion or atmosphere—the project must measure and record:

- actual shared framework/runtime JavaScript;
- per-route client chunks;
- critical and total CSS;
- HTML/RSC/data payload where applicable;
- image candidates and crop-specific transfer at each representative viewport;
- font family/weight/subset cost after Phase 2 approval;
- request count and origin count;
- host/CDN TTFB and caching behavior once deployment is separately approved;
- main-thread work and interaction traces;
- booking-step route/state transition cost;
- optional gallery, map, motion, and atmosphere deltas.

Route-level budgets should then be set separately for at least:

1. Home / cinematic discovery;
2. accommodation listing;
3. accommodation detail;
4. information/policy route;
5. availability/results;
6. booking details/review;
7. confirmation.

Refinement may make a budget stricter. A weaker budget requires measured evidence, a documented tradeoff, and owner approval.

---

# 15. Phase 1 Technical Approval Record

On 22 August 2026, the owner approved the technical foundation below, subject to the explicit corrections already incorporated in this document:

1. **Framework direction:** Next.js App Router + TypeScript, static-first. Astro + React islands is the strongest rejected alternative; a Vite React SPA is rejected for this project.
2. **Rendering boundary:** prerender editorial routes and booking shells where appropriate; use narrow Client Component boundaries; do not make a route request-time dynamic merely to read criteria. Static-first does not approve `output: "export"`.
3. **Backend boundary:** no database, public API, server action, real submission, reservation engine, or payment system.
4. **Content approach:** repository-local typed and build-validated content; no CMS initially.
5. **State approach:** URL for bounded non-sensitive search state, local React state for the journey, and a versioned non-sensitive `sessionStorage` draft with guest details excluded; no custom TTL or timestamp.
6. **Validation/form approach:** Zod approval; native/local forms by default; conditional React Hook Form only for the guest-details step if final complexity justifies it.
7. **Testing direction:** Vitest, Playwright, and `@axe-core/playwright`, with visual regression after compositions stabilize and manual accessibility testing remaining required.
8. **Vendor position:** no initial operational vendors; hosting selection remains deferred until publication is authorized; analytics/RUM and error monitoring remain off unless separately approved.
9. **SEO/indexing policy:** the standalone immersive Dalisara experience is `noindex, follow`; its portfolio case study may be indexable; robots, sitemap, metadata, and schema follow Section 5.
10. **Performance foundation:** the metric, lab, byte, font, image, JavaScript, and third-party budgets in Section 14 are approved, together with separate initial-route and automatic-background transfer reporting.

This approval completes the Phase 1 technical foundation. It does not authorize Phase 2 visual work, application initialization, implementation, exact dependencies or versions, hosting or deployment, vendors, exact availability calendars, production assets, analytics, publication, or any other separately gated action.

---

# 16. Deferred Decisions

The following remain later decisions despite Phase 1 approval:

- exact framework/package versions at authorized initialization;
- exact code and folder structure;
- final date/calendar primitive;
- final component-level state/form implementation;
- final hosting provider and deployment configuration;
- runtime-hosted deployment versus a separately justified static export;
- any configuration for `output: "export"`;
- image build pipeline after final asset direction exists;
- typography files and font subsetting after Phase 2 approval;
- exact availability fixture calendars and scenario dates;
- exact guest-detail fields and final UI placement;
- exact Privacy and Project Note route/surface placement;
- final map interaction and illustration implementation;
- any CMS, analytics, monitoring, external map, or other vendor;
- motion, video, WebGL, and optional atmosphere;
- production publication and field-data collection.

---

# 17. Evidence Consulted

Official documentation reviewed on 22 August 2026:

- [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist) — Server Components, static rendering, code splitting, image/font facilities, metadata, Core Web Vitals, and bundle analysis.
- [Next.js App Router glossary](https://nextjs.org/docs/app/glossary) — prerendering, static export, Server Components, metadata, and image optimization concepts.
- [Astro islands architecture](https://docs.astro.build/en/concepts/islands/) — static HTML by default and selective client hydration.
- [Vite static deployment guide](https://vite.dev/guide/static-deploy.html) — static deployment baseline and distinction from SSR.
- [Zod documentation](https://zod.dev/) — TypeScript-first runtime schema validation.
- [Vitest guide](https://vitest.dev/guide/) — Vite-powered unit testing and supported testing modes.
- [Playwright browser documentation](https://playwright.dev/docs/browsers) — Chromium, Firefox, WebKit, and mobile projects.
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing) — axe integration and the explicit limitation of automated accessibility checks.
- [Web Vitals](https://web.dev/articles/vitals) — LCP, INP, CLS, and 75th-percentile field interpretation.
- [Chrome Lighthouse guidance](https://developer.chrome.com/docs/devtools/lighthouse/) — repeatable lab auditing and the distinction between simulated results and field evidence.

These sources support capability and measurement claims only. Owner approval, recorded on 22 August 2026, is the authority for the technical decisions in this document.

---

# 18. Approved Outcome

The smallest complete technical direction for Dalisara is a static-first, vendor-minimal, TypeScript architecture with a pure local booking domain and narrowly scoped client interaction. It provides a credible route from approved product canon to later implementation without pretending that the fictional resort needs production hospitality infrastructure.

**Current status: APPROVED — PHASE 1 TECHNICAL FOUNDATION.**

This approval closes the technical portion of Phase 1. It is a governance decision, not authorization to initialize or implement the application or begin Phase 2.
