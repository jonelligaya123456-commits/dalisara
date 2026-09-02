# Dalisara

Dalisara is a fictional premium-resort portfolio project that combines editorial hospitality storytelling with a complete, deterministic stay-discovery and simulated-booking experience. It does not represent an operating hotel, live inventory, a real reservation service, payment collection, or a production enquiry channel.

## Current release status

Dalisara is live at [https://dalisara.vercel.app/](https://dalisara.vercel.app/) from production release `9c7f91d45f55ac4f005a77d5dee43ca9ccd95129`. Phase 10D and its five propagation waves are complete, owner-approved, deployed, and production-verified. The public experience remains a fictional portfolio demonstration: booking is simulated, Contact is non-delivering, and every standalone route remains `noindex, follow`.

## Guest experience

The site covers resort discovery, accommodation comparison, destination and access planning, policies, accessibility information, and a local Search → Results → Configure → Guest Details → Review → Simulated Confirmation journey. Availability and confirmation are deterministic fixtures, and the interface states clearly that no reservation or payment is created.

## Architecture and stack

- Next.js 16 App Router, React 19, and strict TypeScript
- Static-first Server Components with narrow Client Component islands
- Repository-local typed content and a presentation-independent booking domain
- Zod validation, URL-based non-sensitive search criteria, and validated versioned `sessionStorage` for non-sensitive booking configuration
- CSS Modules plus global design tokens; no third-party animation runtime, global state library, backend, database, analytics, or third-party client script

Pricing, availability, occupancy, seasonal overlays, rate plans, transfers, deposits, and balances are calculated by pure domain modules under `domain/booking/`. JSX does not maintain a competing pricing implementation.

## Accessibility, responsive design, and motion

The implementation targets WCAG 2.2 AA practices through semantic structure, keyboard operation, visible focus, validation summaries, reduced-motion support, forced-color handling, 320 CSS-pixel reflow, text-spacing resilience, and animation-off usability. Automated axe checks, keyboard regression, browser-device emulation, responsive QA, and prior native browser-zoom checks passed.

This is not a certification claim. Authentic physical-device testing and authentic VoiceOver, NVDA, or equivalent screen-reader testing were not performed for the current portfolio release.

Mobile and tablet layouts use intentional art direction rather than mechanical desktop stacking. Motion is CSS-first, finite, route-specific, and deliberately quieter in the transaction flow. Home alone has a capability-gated native WebGL progressive enhancement; its semantic DOM baseline, reduced-motion treatment, and failure fallback remain complete. There is no scroll-jacking, smooth-scroll replacement, parallax, persistent ambient loop, or third-party animation runtime.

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

## Performance governance and evidence

The historical Phase 8 Lighthouse result below is a local laboratory measurement from 23 August 2026, not production field data. Lighthouse 13.4.1 used its default mobile simulation against a local production build with five independent runs per representative route.

| Measure | Result | Status |
|---|---:|---|
| Stays LCP median | 2.5374908 s against a ≤2.5 s target | Owner-accepted lab performance exception; target not met |
| Third-party client JavaScript | 0 B | Pass |

Current client-JavaScript governance uses two independent cold-cache Chromium `PerformanceResourceTiming.transferSize` checks:

| Surface | Optimized-local implementation guardrail | Deployed Vercel delivery ceiling |
|---|---:|---:|
| Stays / Availability | 152,592 / 153,600 B — Pass | 156,388 / 159,744 B — Pass |
| Transaction | 221,491 / 225,280 B — Pass, limited headroom | 226,810 / 231,424 B — Pass |

The implementation check protects application/runtime weight in an optimized local production build. The deployed check measures the public Vercel representation under normal content negotiation. Neither replaces the other, and the 6 KiB deployment allowance accounts only for measured delivery/runtime representation differences; it is not feature headroom. Normalized with the same compressor, the deployed build measured 152,814 B for Stays / Availability and 221,713 B for transaction. Application chunks did not grow, so the post-release performance P1 is closed without an application optimization or rollback.

Public-production smoke verification is complete. WebPageTest/public-origin validation has not been run, and field data remains unavailable because no real-traffic dataset or approved RUM collection exists. The historical Phase 8 method and results remain in [`docs/PHASE_8_QA_OPTIMIZATION_REPORT.md`](docs/PHASE_8_QA_OPTIMIZATION_REPORT.md).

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
- [`docs/DALISARA_UNIFIED_VISUAL_CONSTITUTION.md`](docs/DALISARA_UNIFIED_VISUAL_CONSTITUTION.md) — current production visual-system authority
- [`docs/APPROVED_DECISIONS.md`](docs/APPROVED_DECISIONS.md) — owner-approved release and performance governance
- [`docs/ASSET_PROVENANCE.md`](docs/ASSET_PROVENANCE.md) — image, illustration, and provenance record

Raw Lighthouse JSON, repeated review screenshots, WebM recordings, and other transient owner-review evidence are intentionally kept outside the public Git baseline. Test-required visual references remain versioned under `tests/`.

## Known limitations and maintenance status

- Production is live and verified at the release SHA above; Phase 10D is closed.
- The historical Phase 8 Stays laboratory LCP remains 37.4908 ms above the unchanged target; this is not field-performance evidence.
- Transaction implementation JavaScript passes with only 3,789 B of headroom under the current optimized-local measurement.
- Physical-device and authentic screen-reader testing were not performed.
- Field Core Web Vitals and public-origin WebPageTest evidence are unavailable/not yet run; no RUM or analytics has been added.
- Canonical links remain intentionally absent while the standalone fictional experience is `noindex, follow` and excluded from a sitemap.
- HTTPS and HSTS are active. A separate, owner-authorized security-header implementation pass is recommended for optional defense-in-depth headers and a compatible CSP; no release-significant vulnerability was identified in this documentation audit.

## License and asset rights

No root software license has been selected. Public repository visibility does not grant permission to copy, modify, or redistribute the project code or project imagery.

The bundled Newsreader and Manrope font subsets remain governed by their respective SIL Open Font License 1.1 notices under `licenses/fonts/`. Generated image provenance and the original project-authored property-map status are documented in [`docs/ASSET_PROVENANCE.md`](docs/ASSET_PROVENANCE.md); those records do not grant a separate asset-reuse license.
