# Dalisara Phase 1 Foundation Brief

**Status:** **APPROVED — PHASE 1 CONSOLIDATED FOUNDATION**
**Approval date:** 22 August 2026
**Purpose:** Concisely identify the complete approved foundation governing Dalisara at the end of Phase 1. This document consolidates decisions; it does not replace their detailed authoritative sources or authorize implementation or Phase 2.

---

# 1. Project Premise

Dalisara is a fictional premium-resort portfolio design and engineering project. It uses maximum presentation realism within a strict fictional-integrity and no-consequential-effect boundary: approved fictional facts may be presented immersively, but the project must not create a real reservation, payment, delivered hotel enquiry, operating-business listing, false property location, real inventory, or fabricated external proof.

# 2. Authoritative Source Map

- `docs/RESORT_PROJECT_CONSTITUTION.md` is the primary product, design, accessibility, responsive, performance, interaction, and engineering decision framework.
- `docs/DALISARA_IDENTITY_RESEARCH.md` governs evidence, strategy, claim boundaries, cultural and environmental safeguards, fictional integrity, asset provenance, and source refresh.
- `docs/DALISARA_FOUNDATION_BRIEF.md` is the authoritative detailed answer to “What exactly is Dalisara?” and the source of truth for resort, product, pricing, booking, service, and policy canon.
- `docs/PHASE_1_TECHNICAL_FOUNDATION_PROPOSAL.md` is the owner-approved technical-foundation record, despite its retained historical filename.
- `docs/APPROVED_DECISIONS.md` is the concise approval ledger.
- This document answers “What complete approved foundation governs the project at the end of Phase 1?”

If summaries conflict with detail, follow the constitution first, then the document with the specific responsibility above and the newest explicit owner approval.

# 3. Truth and Status Model

The experience separates three truth layers:

1. **Verified Destination Context:** externally verifiable and refreshable facts about San Vicente, Long Beach, transport, geography, planning, law, and surrounding hospitality.
2. **Approved Fictional Dalisara Canon:** the intentionally created and owner-approved resort world.
3. **Experience Boundary:** rules preventing fictional presentation from producing deception, transactions, inventory, location claims, or other real operating-business effects.

Every material item is classified as **Verified Real-World Context**, **Proposed Fictional Canon**, **Approved Fictional Canon**, or **Fixture**. Research, proposals, and fixtures never silently become canon.

# 4. Brand Foundation

- **Name:** Dalisara, pronounced **da-lee-SAR-ah**; no invented etymology.
- **Category:** upper-luxury independent coastal retreat.
- **Core idea:** **The Slower Measure**.
- **Working line:** **The coast, at a slower measure.**
- **Guest promise:** **Space to settle into the coast.**
- **Identity territories:** long horizon, considered journey, seasonal honesty, material restraint, clear hospitality, and earned responsibility.

The identity is composed, warm, observant, tactile, precise, generous, and quietly confident; it avoids generic luxury, paradise, exclusivity, pseudo-cultural authority, and unsupported sustainability language.

# 5. Product and Property Foundation

Dalisara is a low-density, predominantly single-level, fictional west-facing resort organized from shaded inland arrival and grove areas toward the shore. It has **32 accommodations** in five categories: Grove Pavilion, Shore Pavilion, Pool Villa, Family Pool Villa, and Dalisara House.

Its hospitality foundation includes The Shore Kitchen, Canopy Bar, Garden Table private dining, in-villa dining, a restrained wellness and movement program, and six signature experiences. Design-aware couples are the primary audience; premium families and small multi-generational groups are secondary. Service is high-touch and relaxed, without a butler tier. The property has defined physical-accessibility configurations and candid beach/experience limitations. Responsibility is expressed through approved systems, never fabricated certifications or measured outcomes.

All category counts, dimensions, occupancy, bedding, service, accessibility, and responsibility detail remains authoritative only in `docs/DALISARA_FOUNDATION_BRIEF.md`.

# 6. User Journey and Product Scope

The primary journey is:

**Discovery → Evaluation → Availability → Selection → Configuration → Add-ons → Guest details → Review → Simulated confirmation**

- **Core:** essential discovery, accommodation evaluation, destination and access planning, policies and trust content, simulated availability, configuration, guest details, review, confirmation, and recovery states.
- **Optional:** enhancements that deepen a usable core, such as selected galleries or approved map interaction.
- **Deferred:** later editorial, media, atmospheric, or operational ideas without a current product requirement.
- **Out of Scope:** real inventory, reservations, payments, enquiries, accounts, CRM, live operational integrations, fabricated proof, or other consequential hotel behavior.

The detailed route and feature classification remains in `docs/DALISARA_FOUNDATION_BRIEF.md`.

# 7. Content Foundation

The approved content model covers accommodations, amenities, facilities and property locations, dining, wellness, experiences, rate plans, seasonal pricing, packages/offers, destination guidance, policies, privacy, project disclosure, FAQs, media, property map, and later editorial content where approved.

Initial content is repository-local, typed, and validated at build/test boundaries. A content adapter boundary must keep presentation independent from storage. No CMS, database, or live content service is approved initially.

# 8. Booking and Pricing Foundation

Availability is a deterministic fictional simulation: canon sets category inventory ceilings and business rules; versioned Fixtures provide demonstration availability and scenario state; pure domain logic evaluates eligibility and price; presentation only displays those results.

The simulated journey permits one accommodation per reservation. It applies Green, High, and Festive seasons; night-by-night cross-season pricing; the five-night Festive overlay; occupancy and bedding validation; rate-plan eligibility and non-stacking rules; whole-PHP authoritative arithmetic; exact displayed-component reconciliation; approved supplements and add-ons; and the 14-calendar-day cancellation and balance boundary. Detailed rates and rules remain authoritative in `docs/DALISARA_FOUNDATION_BRIEF.md`.

# 9. Locale

- **Language:** English (Philippines).
- **Policy timezone:** Asia/Manila.
- **Currency:** PHP, calculated as integer whole pesos.
- **Dates and times:** human-readable Philippine conventions in presentation; date-only canonical stay values and explicit resort-local policy boundaries in logic.

# 10. Simulation, Privacy, and Disclosure

The experience creates no real reservation, payment, delivered enquiry, inventory hold, or operating-hotel consequence. Privacy content and the Project Note / Concept Disclosure are separate responsibilities: one explains actual data behavior; the other explains the fictional project boundary.

Names, email addresses, phone numbers, free text, accessibility requests, celebration information, exact child ages, and other personal or sensitive guest details must remain outside URLs, `sessionStorage`, `localStorage`, analytics, logs, monitoring payloads, and Fixtures. Only explicitly approved non-sensitive search and configuration state may use URLs or versioned `sessionStorage`.

# 11. Browser and Device Baseline

The approved viewport baseline is **360×800**, **390×844**, **768×1024**, **1366×768**, and **1440×900 or larger**. Release-relevant verification must cover current Chromium, Firefox, and WebKit/Safari where practical, together with keyboard, touch, 320 CSS-pixel reflow, 200% zoom, reduced motion, forced colors/high contrast, and a real-mobile-device spot check where available.

# 12. Asset and Provenance Foundation

Every asset belongs to one of five classes:

1. generated or commissioned representation of fictional Dalisara;
2. generic licensed editorial atmosphere;
3. verified real San Vicente destination imagery;
4. illustration, map, or diagram; or
5. temporary Fixture.

Final assets require appropriate creator/method, source, licence or usage right, attribution, transformation, and real-versus-fictional provenance records. Competitor imagery, false documentary proof, hotlinked production assets, and false property pins are prohibited. Phase 1 selects no final production asset or visual art direction.

# 13. Approved Technical Architecture

Use **Next.js App Router + TypeScript** with static-first rendering, Server Components by default, and the smallest practical Client Component boundaries for browser interaction. Editorial and discovery content is prerendered wherever practical, core content and navigation remain in rendered HTML, and booking criteria must not make whole routes request-time dynamic without a separately justified need.

The initial application has no database, reservation backend, public API, real inventory, payment, CRM, email delivery, accounts, or authentication. Repository-local typed content and a pure, presentation-independent booking/pricing domain remain separate from UI and Fixtures. The approach is vendor-minimal.

Static-first does **not** approve or mandate `output: "export"`. Hosting, runtime versus static-export deployment, caching, headers/CSP, and the final image pipeline remain deferred. Default Next.js image optimization may require compatible runtime support; any later static export requires an explicitly approved image strategy.

# 14. State, Validation, and Forms

URLs contain only minimum, non-sensitive, shareable criteria: date range, adult/child/infant age-band counts, and category or rate plan only where justified. Reactive query state belongs in a narrow Client Component with an appropriate Suspense boundary when `useSearchParams` is needed; callbacks may use `URLSearchParams` directly.

The bounded booking journey uses explicit local typed state and no global state library initially. A versioned `sessionStorage` record may restore only non-sensitive search/configuration state. It has schema validation, safe reset, visible clear/restart actions, and completion/restart clearing, but no custom TTL, inactivity timer, or expiration timestamp. Derived prices, eligibility, nights, seasons, deposits, balances, and totals are recalculated by the authoritative domain rather than persisted as competing copies.

Zod is approved for runtime validation. Semantic native forms remain the baseline. React Hook Form is conditionally authorized only for the guest-details step if measured form complexity justifies it. The final accessible date-input primitive remains deferred.

# 15. Testing and Accessibility Foundation

Vitest is approved for pure domain/unit tests; Playwright for browser and end-to-end journeys; and `@axe-core/playwright` for supporting automated accessibility checks. Automated axe success is not proof of WCAG conformance. Manual keyboard, focus, screen-reader spot, zoom/reflow, touch, forced-colors/high-contrast, reduced-motion, error, status-announcement, and non-drag-alternative checks remain mandatory where relevant. Visual regression begins only after Phase 3/4 compositions stabilize.

# 16. Performance Foundation

Approved user-experience targets are **LCP ≤ 2.5 s**, **INP ≤ 200 ms**, **CLS ≤ 0.1**, and representative field **TTFB ≤ 800 ms** where meaningful field evidence exists. The repeatable mobile lab gate is **LCP ≤ 2.5 s**, **CLS ≤ 0.1**, and **TBT ≤ 200 ms**; TBT is only a lab proxy and must never be reported as INP.

Cold initial-route ceilings are:

| Budget | Discovery | Booking / transaction |
|---|---:|---:|
| Total transfer | ≤ 1.5 MiB | ≤ 1.0 MiB |
| Client JavaScript | ≤ 150 KiB | ≤ 220 KiB |
| LCP image | ≤ 350 KiB | ≤ 250 KiB |
| Fonts | ≤ 160 KiB across all routes | ≤ 160 KiB across all routes |
| Third-party client script | 0 KiB | 0 KiB |

Measurement must report **initial route transfer** and **automatic background transfer** separately. Automatic prefetch and future-route payloads cannot be hidden or treated as genuinely deferred; material background cost must be constrained or disabled. Genuine interaction-triggered transfer is reported separately. After an authorized minimal production build exists, route-specific framework, payload, CSS, image, font, request, main-thread, and interaction budgets must be measured and refined. Any weaker budget requires evidence, a documented tradeoff, and owner approval.

# 17. SEO and Indexing

The standalone immersive Dalisara experience is **`noindex, follow`**. The truthful portfolio case-study page may be indexable. Standalone pages still require truthful metadata and must not emit `Hotel`, `LodgingBusiness`, real-property `Offer`, real hotel availability, `Review`, `AggregateRating`, real Dalisara address or coordinates, or real local-business schema as if Dalisara operated.

Do not block the standalone experience in `robots.txt` merely to deindex it; crawlers must be able to observe `noindex`. Do not include standalone `noindex` URLs in an XML sitemap advertising canonical indexable portfolio URLs. The portfolio case study may be included when it exists.

# 18. Deferred Decisions

Phase 1 does not decide the Phase 2 visual foundation: exact typography and font files, type scale, palette/tokens, imagery, crops, grid, spacing, composition, component/control appearance, motion, or production assets.

It also defers exact Next.js, React, and package versions; final source structure and component boundaries; date/calendar UI primitive; exact implementation; hosting provider; runtime versus static-export deployment and configuration; image processing; security headers/CSP; production infrastructure; exact availability Fixture calendars; remaining later content details; final Privacy and Project Note placement; any unapproved vendor; analytics; deployment; and publication.

Named architecture-level tools are approved, but no package is installed and no exact version is selected. React Hook Form remains conditional.

# 19. Phase 1 Exit Status

**Phase 1 is complete** because the product/business foundation, technical foundation, browser/device baseline, asset governance, performance budgets, architecture choice, alternatives and tradeoffs are approved, and the complete decision set is now consolidated here.

This is a governance exit only. **Phase 2 Visual Foundation is not started. Website implementation is not started.** The next phase remains subject to its own approval boundary.
