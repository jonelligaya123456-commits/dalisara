# Dalisara

Dalisara is a fictional premium-resort portfolio project that combines editorial hospitality storytelling with a complete, deterministic stay-discovery and simulated-booking experience. It does not represent an operating hotel, live inventory, a real reservation service, payment collection, or a production enquiry channel.

## Guest experience

The site covers resort discovery, accommodation comparison, destination and access planning, policies, accessibility information, and a local Search → Results → Configure → Guest Details → Review → Simulated Confirmation journey. Availability and confirmation are deterministic fixtures, and the interface states clearly that no reservation or payment is created.

## Architecture and stack

- Next.js 16 App Router, React 19, and strict TypeScript
- Static-first Server Components with narrow Client Component islands
- Repository-local typed content and a presentation-independent booking domain
- Zod validation, URL-based non-sensitive search criteria, and validated versioned `sessionStorage` for non-sensitive booking configuration
- CSS Modules plus global design tokens; no animation runtime, global state library, backend, database, analytics, or third-party client script

Pricing, availability, occupancy, seasonal overlays, rate plans, transfers, deposits, and balances are calculated by pure domain modules under `domain/booking/`. JSX does not maintain a competing pricing implementation.

## Accessibility, responsive design, and motion

The implementation targets WCAG 2.2 AA practices through semantic structure, keyboard operation, visible focus, validation summaries, reduced-motion support, forced-color handling, 320 CSS-pixel reflow, text-spacing resilience, and animation-off usability. Automated axe checks, keyboard regression, browser-device emulation, responsive QA, and prior native browser-zoom checks passed.

This is not a certification claim. Authentic physical-device testing and authentic VoiceOver, NVDA, or equivalent screen-reader testing were not performed for the current local portfolio build.

Mobile and tablet layouts use intentional art direction rather than mechanical desktop stacking. Motion is CSS-first, finite, route-specific, and deliberately quieter in the transaction flow. There is no scroll-jacking, smooth-scroll replacement, parallax, ambient loop, or atmosphere runtime.

## Testing

```bash
pnpm typecheck
pnpm lint
pnpm test:unit
pnpm build
pnpm test:e2e
pnpm source:hygiene
pnpm audit:public
```

The suite includes pure booking-domain tests, Chromium/Firefox/WebKit journey coverage, accessibility checks, responsive and privacy assertions, and deterministic visual-regression references. The committed visual baselines use the approved macOS Chromium reference environment; the visual test is skipped on other operating systems rather than treating cross-platform rasterization as equivalent evidence.

## Local / lab release measurements

These are local laboratory measurements from 23 August 2026, not production field data. Lighthouse 13.4.1 used its default mobile simulation against a local production build with five independent runs per representative route. Transfer budgets were measured in Chromium at 390×844 with fresh storage, disabled cache, and compressed transfer sizes.

| Measure | Result | Status |
|---|---:|---|
| Stays LCP median | 2.5374908 s against a ≤2.5 s target | Owner-accepted lab performance exception; target not met |
| Stays client JavaScript | 152,410 / 153,600 B | Pass |
| Transaction client JavaScript | 221,214 / 225,280 B | Pass, limited headroom |
| Third-party client JavaScript | 0 B | Pass |

WebPageTest is deferred because no public deployment target is authorized. Field data is unavailable because there is no public production origin or real traffic. The detailed method and results are recorded in [`docs/PHASE_8_QA_OPTIMIZATION_REPORT.md`](docs/PHASE_8_QA_OPTIMIZATION_REPORT.md).

## Local development

Requirements:

- Node.js 20.9.0 or newer; the approved local release was verified with Node.js 24.16.0
- pnpm 11.7.0, pinned through `packageManager`

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. For a production-mode local run:

```bash
pnpm build
pnpm start
```

## Project records

- [`docs/PHASE_1_FOUNDATION_BRIEF.md`](docs/PHASE_1_FOUNDATION_BRIEF.md) — approved product and technical foundation map
- [`docs/PHASE_5_FUNCTIONAL_ARCHITECTURE_REPORT.md`](docs/PHASE_5_FUNCTIONAL_ARCHITECTURE_REPORT.md) — booking and state architecture
- [`docs/PHASE_6_MOTION_INTERACTION_POLISH_REPORT.md`](docs/PHASE_6_MOTION_INTERACTION_POLISH_REPORT.md) — motion and interaction boundaries
- [`docs/PHASE_8_QA_OPTIMIZATION_REPORT.md`](docs/PHASE_8_QA_OPTIMIZATION_REPORT.md) — final local QA and measured limitations
- [`docs/ASSET_PROVENANCE.md`](docs/ASSET_PROVENANCE.md) — image, illustration, and provenance record

Raw Lighthouse JSON, repeated review screenshots, WebM recordings, and other transient owner-review evidence are intentionally kept outside the public Git baseline. Test-required visual references remain versioned under `tests/`.

## Known limitations and deployment status

- Stays LCP remains 37.4908 ms above the unchanged local lab target.
- Transaction JavaScript passes with limited headroom.
- Physical-device and authentic screen-reader testing were not performed.
- WebPageTest, production HTTPS/header checks, public-origin TTFB, canonical production URL, and production-host validation remain deferred.
- Public deployment and production validation are not authorized.

## License and asset rights

No root software license has been selected. Public repository visibility does not grant permission to copy, modify, or redistribute the project code or project imagery.

The bundled Newsreader and Manrope font subsets remain governed by their respective SIL Open Font License 1.1 notices under `licenses/fonts/`. Generated image provenance and the original project-authored property-map status are documented in [`docs/ASSET_PROVENANCE.md`](docs/ASSET_PROVENANCE.md); those records do not grant a separate asset-reuse license.
