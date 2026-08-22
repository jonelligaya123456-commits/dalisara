# Phase 6 Motion & Interaction Polish Report

**Date:** 23 August 2026
**Phase 6 status:** `COMPLETE - OWNER APPROVED`
**Phase 7 status:** `NOT STARTED`

## 1. Start gate and scope

Phase 5 was `COMPLETE - OWNER APPROVED` before this work began. Phase 6 was implemented as a restrained, local motion and interaction-polish candidate and received final owner approval on 23 August 2026. Phase 6 is complete. Phase 7 atmosphere has not begun.

The pass does not change the product foundation, route architecture, pricing or availability logic, booking-state model, content, visual composition, approved responsive behavior, or server/client ownership. No dependency was added.

## 2. Pre-change production baseline

The repeatable baseline is stored at `artifacts/phase6-owner-review/performance/before-transfer-and-runtime.json` and can be rerun with `DALISARA_MEASUREMENT_LABEL=before pnpm measure:phase6` against a production build.

Measurement conditions: Playwright Chromium; production server; one fresh browser context per route; HTTP cache disabled; no CPU or network throttling; 1.2-second post-load observation; one diagnostic run at `390×844` and `1440×900`. Transfer totals are compressed response-body bytes observed by the browser and are not source bundle sizes. All requests remained local.

| Route | View | Transfer | Client JS | CSS | Fonts | Images | Third-party JS | LCP | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | Mobile | 317,632 B | 144,536 B | 8,838 B | 29,056 B | 127,596 B | 0 B | 128 ms | 0 |
| Stays | Mobile | 325,287 B | 153,880 B | 12,239 B | 29,056 B | 122,976 B | 0 B | 36 ms | 0 |
| Shore Pavilion | Mobile | 225,819 B | 144,536 B | 8,838 B | 29,056 B | 37,464 B | 0 B | 44 ms | 0 |
| Configure | Mobile | 266,374 B | 220,739 B | 12,239 B | 29,056 B | 0 B | 0 B | 24 ms | 0 |
| Home | Wide | 548,844 B | 144,536 B | 8,838 B | 29,056 B | 358,808 B | 0 B | 44 ms | 0 |
| Stays | Wide | 587,431 B | 153,880 B | 12,239 B | 29,056 B | 385,120 B | 0 B | 36 ms | 0 |
| Shore Pavilion | Wide | 380,313 B | 144,536 B | 8,838 B | 29,056 B | 191,958 B | 0 B | 36 ms | 0 |
| Configure | Wide | 266,374 B | 220,739 B | 12,239 B | 29,056 B | 0 B | 0 B | 24 ms | 0.8232* |

*The single wide Configure CLS value is an isolated baseline outlier: the corresponding mobile baseline, post-change mobile result, post-change wide result, and the Phase 5 canonical measurement are all `0`. It is retained transparently and is not used to claim a Phase 6 CLS improvement.

## 3. Route-by-route motion allowances

| Surface | Allowance | Implemented treatment |
| --- | --- | --- |
| Home | Moderate, editorial | One finite heading settle; focused/hovered stay links receive directional feedback. |
| Stays / Results | Low, functional | No page-heading entrance; result state settles once; accommodation media responds subtly to its link. |
| Accommodation detail | Moderate, editorial | One finite title settle and one finite hero-image settle. |
| Dining | Low–moderate | One finite opening-image settle. |
| Wellness | Low, calm | One finite title settle and one finite sanctuary-image settle. |
| Experiences | Moderate, strongest editorial allowance | Intro copy and image settle from complementary directions, once. |
| Destination | Moderate | One finite title settle and one finite lead-image settle. |
| Getting Here | Low | Shared navigation/link feedback only. |
| About / Our Place | Moderate | One finite title settle and one finite intro-image settle; the approved A–I map remains static. |
| Booking transaction | Minimal, functional | State feedback, selection, validation, and progression only; no cinematic transition. |

## 4. Motion system

The small CSS token set defines `160 ms` fast feedback, `260 ms` standard feedback, and `720 ms` finite editorial settling, with two explicit easing curves and bounded `8 px` / `20 px` travel distances. Medium travel becomes `12 px` on compact screens.

All motion uses opacity and/or transform. No `transition: all`, blanket `will-change`, infinite animation, timer loop, observer-driven reveal, scroll listener, scroll replacement, scroll-jacking, scroll pinning, parallax, pointer-follow effect, WebGL, canvas effect, or ambient atmosphere was added.

## 5. Discovery and editorial motion

Discovery motion is selective rather than universal. It reinforces the opening hierarchy on Home and selected editorial routes, gives Experiences a slightly more expressive but still finite introduction, and leaves Stays deliberately quieter. Content is fully present in the initial HTML and never depends on an animation to become visible.

## 6. Transaction feedback

Booking changes are limited to functional feedback: explicit button and field-state transitions, active-step emphasis, and one finite state entrance for results, validation/error, journey, and confirmation surfaces. Booking prices, summaries, controls, errors, and progression remain immediately readable and operable. No pricing or domain computation moved into presentation code.

## 7. Navigation and micro-interactions

Desktop and mobile navigation, skip-link, plan links, buttons, radio controls, and accommodation links use explicit property transitions. Hover effects that depend on a precise pointer are gated behind fine-pointer hover capability; keyboard focus remains a first-class trigger. Touch behavior does not depend on hover.

## 8. Architecture and dependency result

The implementation is CSS-first. No new React client component, hook, event listener, runtime library, animation package, smooth-scroll package, or third-party script was added. Existing Server Component and client-component boundaries are unchanged. Dependency change: `NONE`.

## 9. Reduced motion and animation-off behavior

`prefers-reduced-motion: reduce` removes transforms and animations and reduces applicable transition durations to an effectively immediate value. Print also disables animation and transition. Automated reduced-motion coverage found no remaining content motion in the tested surfaces.

A separate animation-off test injects `animation: none` and `transition: none`; discovery content remains visible and complete, and the full booking interaction tested remains immediately usable, including focused validation feedback.

## 10. JavaScript-disabled discovery

With JavaScript disabled, Home rendered its approved heading and stay link, normal navigation reached Dining, and Dining rendered its approved heading and lead content. Motion is enhancement-only and does not gate discovery content or links.

## 11. Responsive behavior

Automated checks covered `390×844`, `768×1024`, and `1440×900` across Home, Stays, Shore Pavilion, Experiences, Destination, About, and Plan. No page-level horizontal overflow was found; headings, media, navigation, and transaction controls remained visible and reachable. Compact motion distances and touch-first controls are preserved.

## 12. Accessibility verification

The Phase 6 suite verifies keyboard-usable focus and validation behavior, reduced motion, animation-off behavior, touch-first navigation, JavaScript-disabled discovery, clean runtime state, and no serious or critical Axe findings on representative discovery, detail, results, and transaction surfaces in Chromium, Firefox, and WebKit.

Physical-device verification and screen-reader verification remain later QA items. Final comprehensive performance and accessibility validation remains assigned to Phase 8; these do not invalidate Phase 6 closure.

## 13. Effect inventory

| Effect | Routes/surfaces | Trigger | Duration | Purpose | Reduced/off behavior |
| --- | --- | --- | ---: | --- | --- |
| Editorial vertical settle | Home, Shore detail, Wellness, Destination, About, Experiences copy | Initial render | 720 ms, once | Opening hierarchy and orientation | Removed |
| Editorial horizontal settle | Experiences media | Initial render | 720 ms, once | Editorial continuity | Removed |
| Image scale settle | Shore detail, Dining, Wellness, Experiences, Destination, About | Initial render | 720 ms, once | Quiet visual continuity | Removed |
| Result/state entrance | Results, errors, journey, confirmation | Deterministic state render | 260 ms, once | State-change orientation | Removed |
| Link/media response | Navigation, stay links, accommodation cards | Hover or focus | 160–260 ms | Affordance and feedback | Effectively immediate |
| Button/control response | Booking and shared controls | Hover, focus, active, selection | 160–260 ms | Functional feedback | Effectively immediate |

## 14. Post-change resource comparison

The matching post-change artifact is `artifacts/phase6-owner-review/performance/after-transfer-and-runtime.json`.

| Route | View | Transfer | Client JS | CSS | Third-party JS | LCP | CLS | Transfer delta | JS delta | CSS delta |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | Mobile | 318,315 B | 144,536 B | 9,519 B | 0 B | 60 ms | 0 | +683 B | 0 B | +681 B |
| Stays | Mobile | 326,185 B | 153,894 B | 13,119 B | 0 B | 36 ms | 0 | +898 B | +14 B* | +880 B |
| Shore Pavilion | Mobile | 226,502 B | 144,536 B | 9,519 B | 0 B | 40 ms | 0 | +683 B | 0 B | +681 B |
| Configure | Mobile | 267,269 B | 220,751 B | 13,119 B | 0 B | 20 ms | 0 | +895 B | +12 B* | +880 B |
| Home | Wide | 549,527 B | 144,536 B | 9,519 B | 0 B | 44 ms | 0 | +683 B | 0 B | +681 B |
| Stays | Wide | 588,329 B | 153,894 B | 13,119 B | 0 B | 40 ms | 0 | +898 B | +14 B* | +880 B |
| Shore Pavilion | Wide | 380,996 B | 144,536 B | 9,519 B | 0 B | 40 ms | 0 | +683 B | 0 B | +681 B |
| Configure | Wide | 267,269 B | 220,751 B | 13,119 B | 0 B | 20 ms | 0 | +895 B | +12 B* | +880 B |

*No application JavaScript was added. The very small compressed-transfer differences are build/transport variation in shared existing chunks, not a new Phase 6 client module.

The measured current transaction value is `220,751 B / 225,280 B`, leaving `4,529 B` in this run: `PASS - LIMITED HEADROOM`. The carried-forward Phase 5 canonical value remains `220,747 B / 225,280 B`, with `4,533 B` headroom. The four-byte measurement difference does not change the status or watch item. Third-party JavaScript remains `0 B`.

## 15. Stays performance gate

Because Stays presentation CSS changed, the exact five-run Lighthouse 13.4.1 mobile production protocol was rerun. Artifacts are stored as `stays-mobile-run-1.json` through `stays-mobile-run-5.json` plus `stays-mobile-summary.json`.

| Run | LCP | CLS | TBT | Performance score |
| --- | ---: | ---: | ---: | ---: |
| 1 | 2.5409559 s | 0 | 4 ms | 0.97 |
| 2 | 2.53890415 s | 0 | 3 ms | 0.97 |
| 3 | 2.53832085 s | 0 | 3 ms | 0.97 |
| 4 | 2.5372346 s | 0 | 3 ms | 0.97 |
| 5 | 2.53951065 s | 0 | 4 ms | 0.97 |

Post-change median: `2.53890415 s`; worst: `2.5409559 s`. The Phase 5 post-surgical median was `2.53684525 s`, so the median difference is approximately `+2.06 ms`, within normal run variation. The unchanged `≤2.5 s` target is still missed by approximately `38.9 ms`; `TEMPORARY STAYS PERFORMANCE EXCEPTION REMAINS`. This pass does not reopen or weaken the accepted exception.

## 16. Evidence

Repeatable candidate recordings are stored at:

- `artifacts/phase6-owner-review/phase6-desktop-normal.webm`
- `artifacts/phase6-owner-review/phase6-mobile-normal.webm`
- `artifacts/phase6-owner-review/phase6-reduced-motion.webm`

The capture script recreates these recordings and removes temporary capture files. The files were generated successfully and are non-empty. QuickTime Player reported that the WebM container was incompatible, so native QuickTime playback was not claimed. Automated browser assertions and live route inspection provide the functional evidence; the recordings remain supporting owner-review artifacts, not permanent baselines.

## 17. Validation

- `pnpm typecheck` — PASS
- `pnpm lint` — PASS
- `pnpm test:unit` — PASS, `59/59`
- `pnpm build` — PASS, `23` static pages
- `pnpm exec playwright test tests/phase6.spec.ts` — PASS, `18/18` across Chromium, Firefox, and WebKit
- Full `pnpm test:e2e` — PASS, `169` passed with `2` intentional screenshot-only skips across Chromium, Firefox, and WebKit. The first invocation did not start because the measurement server still held port `3100`; after that local process was stopped, the unchanged command passed.
- `git diff --check` — PASS

## 18. Files changed for Phase 6

- Motion styling: `app/globals.css`, `app/home.module.css`, `app/stays/stays.module.css`, `app/stays/[slug]/detail.module.css`, `app/editorial-pages.module.css`, `app/wellness/wellness.module.css`, `app/experiences/experiences.module.css`, `app/destination/destination.module.css`, `app/about/about.module.css`, `components/SiteShell.module.css`, `components/Primitives.module.css`, and `components/booking/booking.module.css`.
- Validation/evidence: `tests/phase6.spec.ts`, `scripts/measure-phase6.mjs`, `scripts/measure-phase6-lighthouse.mjs`, `scripts/capture-phase6.mjs`, `package.json`, and `artifacts/phase6-owner-review/`.
- Governance: `docs/APPROVED_DECISIONS.md`, `docs/IMPLEMENTATION_PROGRESS.md`, and this report.

The durable Phase 6 decisions were promoted to `docs/APPROVED_DECISIONS.md` only after explicit owner approval. The final owner closeout changed no application code.

## 19. Known limitations and carried-forward items

- The Stays performance exception remains unresolved.
- Transaction client JavaScript retains limited headroom; Phase 7 and later work must avoid heavy client-side dependencies on the transaction surface.
- The transfer/runtime table is a repeatable synthetic diagnostic, not real-user field data.
- Candidate WebM playback could not be visually verified in QuickTime Player because that app rejected the container; no incompatible playback was reported as passed.
- Physical-device, screen-reader, and final Phase 8 performance/accessibility verification remain later QA items.

## 20. Owner closeout and governance status

On 23 August 2026, the owner returned `PASS / APPROVED`, accepted the restrained Phase 6 motion and interaction treatment, and required no further correction. The durable Phase 6 decisions are recorded in `docs/APPROVED_DECISIONS.md`. Phase 6 is `COMPLETE - OWNER APPROVED`. Phase 7 remains `NOT STARTED`. Implementation remains `IN PROGRESS`.

**Exact next action:** `PHASE 7 — OPTIONAL ATMOSPHERE DECISION`
