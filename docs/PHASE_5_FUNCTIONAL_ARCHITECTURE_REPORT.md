# PHASE 5 FUNCTIONAL ARCHITECTURE IMPLEMENTATION REPORT

**Status:** `COMPLETE - OWNER APPROVED`
**Implementation date:** 22 August 2026
**Evidence status:** `OWNER APPROVED; CAPTURED ARTIFACTS REMAIN SUPPORTING NON-BASELINE EVIDENCE`

## 1. START GATE

`PASSED`. Phase 4 Responsive Art Direction was formally `COMPLETE - OWNER APPROVED` before Phase 5 began. Phase 5 started from `NOT STARTED`, was marked `IN PROGRESS` before application work, and remained within the authorized local simulation. Phase 6 and Phase 7 remain `NOT STARTED`.

## 2. FILES MODIFIED

Major Phase 5 paths:

- `domain/booking/`: pure canon, dates, occupancy, availability, pricing, schemas, session reconciliation, types, and five unit-test files.
- `components/booking/`: shared native search form, Stays search/results island, booking journey, helpers, and scoped styles.
- `app/stays/page.tsx` and `app/plan-your-stay/`: static-first route composition, functional journey, direct-confirmation recovery, and route error recovery.
- `app/privacy/page.tsx` and `app/contact/page.tsx`: truthful implementation and non-transmission copy.
- `content/accommodations.ts`: consumes the Phase 5 booking canon rather than duplicating inventory/rate/occupancy values.
- `tests/phase5.spec.ts`, `vitest.config.mts`, `package.json`, and `pnpm-lock.yaml`: functional and domain validation.
- `scripts/capture-phase5.mjs` and `scripts/measure-phase5.mjs`: reproducible owner evidence and local functional measurement.
- `artifacts/phase5-owner-review/`: 23 candidate screenshots and performance JSON.
- `docs/PHASE_5_OWNER_MANUAL_TEST_SCRIPT.md`, this report, and `docs/IMPLEMENTATION_PROGRESS.md`.

`docs/APPROVED_DECISIONS.md` was not changed during Phase 5.

## 3. DEPENDENCIES

- Zod `4.4.3`: used at URL, guest-form, and versioned-session trust boundaries.
- Vitest `4.1.11`: used for fast pure-domain tests without a browser.
- React Hook Form: `NOT REQUIRED`. The guest form has three fields and straightforward controlled state; adding a form abstraction would not reduce complexity.
- Date library: `NOT REQUIRED`. Date-only ISO values are parsed and enumerated with small Gregorian/UTC primitives. No locale/time-zone instant conversion is used for booking rules.

Both installed versions were checked against the official npm registry before installation. No CMS, date picker, state framework, API client, payment library, analytics library, or vendor SDK was added.

## 4. STATIC-FIRST / CLIENT ARCHITECTURE

All routes remain statically prerendered or statically generated. Site shell, navigation, introductions, simulation disclosure, accommodation editorial content, policy, privacy, and recovery copy are Server Component/static HTML output. `/stays` adds one narrow client island for native search controls, URL synchronization, deterministic results, and selection. `/plan-your-stay` adds one client journey for configuration, transient guest entry, review, and local confirmation. The client boundary contains only behavior that requires browser state; it does not turn the whole route or site into a client application.

Without JavaScript, the meaningful route introductions, canon content, and simulation boundary remain available. Search and booking controls are explicitly the JavaScript-required local utility.

## 5. DOMAIN ARCHITECTURE

Pure modules separate business logic from React:

- `canon.ts`: one source for five categories, inventory counts, rates, occupancy, and rate-plan policy.
- `dates.ts`: ISO date parsing, night enumeration, seasons, minimum/max stay, and policy boundary arithmetic.
- `occupancy.ts`: eligibility and chargeable-child rules.
- `availability.ts`: deterministic local inventory scenarios layered over canonical categories.
- `pricing.ts`: nightly subtotal, accommodation-only discounts, supplement, due-now amount, remaining balance, and peso formatting.
- `schemas.ts`: Zod parsing for URL search, guest details, and session payloads.
- `session.ts`: versioned draft construction, validation, reconciliation, and dependent-state invalidation.
- `types.ts`: explicit domain identifiers and data contracts.

UI components consume these functions; they do not recalculate canon rules independently.

## 6. DATE MODEL

Search values are calendar dates in `YYYY-MM-DD`, not timestamps. Manual validation rejects malformed or impossible Gregorian dates. Each stay is represented as check-in-inclusive/check-out-exclusive nights. Arithmetic uses UTC only as a stable implementation primitive after manual date parsing, avoiding `new Date(string)` parsing and host-time-zone drift.

Business meaning is the resort's Asia/Manila calendar date. No midnight instant, device locale, DST conversion, or current-clock comparison changes a quoted stay. The Philippines has no DST, but the model remains date-only rather than depending on that fact. Past-date blocking was deliberately not invented because no approved operating-date policy exists.

## 7. URL STATE

Only `checkIn`, `checkOut`, `adults`, `children`, and `infants` are shareable URL parameters. Zod validates completeness, supported keys, exact date syntax, and integer count bounds; domain validation then checks order and stay length. Missing, malformed, duplicate/unsupported, and invalid combinations recover on the Stays route without crashing.

A submitted search uses `router.push`, so committed searches participate in Back/Forward history. Direct valid URLs deterministically produce the same results. Accommodation, rate plan, journey step, confirmation reference, and guest PII never enter the URL.

## 8. URL / SESSION PRECEDENCE

A complete valid URL search is authoritative. If a safe session draft exists, it is reconciled against that URL. Any changed search invalidates selected accommodation, rate plan, and later step as required. An invalid URL is never overridden by session state. With no search URL, a valid session draft may restore the search by replacing the current Stays URL. Corrupt or unsupported-version session data is discarded. This precedence is covered by direct, conflicting, corrupt, Back/Forward, and edit-after-selection E2E tests.

## 9. STATE ARCHITECTURE

- URL state: committed dates and guest counts only.
- Journey state: selected accommodation, selected rate plan, and current non-confirmation step.
- Derived state: nights, seasons, availability, occupancy, prices, discount, supplement, due-now amount, balance, and cancellation boundary; never persisted as authoritative totals.
- Session state: versioned, non-sensitive recovery draft.
- Guest-form state: name, email, and optional phone held only in current React memory.
- Confirmation state: ephemeral local reference and already-derived safe booking choices, cleared on restart/navigation.

No global state dependency, database, server session, or URL-encoded transaction object is used.

## 10. SESSION STORAGE

Key: `dalisara.booking-draft`; schema version: `1`. Persisted fields are search criteria, selected accommodation ID, selected rate-plan ID, and safe journey step. Prohibited fields include name, email, phone, confirmation reference, calculated money, cookies, analytics identifiers, and any payment data.

Zod validates every read. Unsupported or corrupt payloads are removed and a recoverable status is shown. Reads occur after hydration, never during server rendering. A refresh at configure safely restores the draft. A refresh after guest entry/review deliberately loses PII and returns to Guest Details with an explanatory status while retaining only the safe choices. Completion and Start over remove the draft.

## 11. AVAILABILITY FIXTURE

Availability is deterministic and explicitly local. It never claims operating inventory. Canonical category/inventory facts remain in `canon.ts`; `availability.ts` applies a separate scenario fixture:

- `1–4 September 2026`: documented no-results scenario for all categories.
- `10–13 November 2026`: Shore Pavilion documented unavailable scenario while eligible alternatives remain.
- Other valid supported dates: deterministic remaining counts per category.

Occupancy eligibility is evaluated independently from fixture availability, so an unavailable stay and an ineligible stay have distinct explanations.

## 12. OCCUPANCY

- Grove Pavilion: maximum 3 total; maximum 2 adults; maximum 1 child.
- Shore Pavilion: maximum 3 total; maximum 2 adults; maximum 1 child.
- Pool Villa: maximum 2 total; adults only; children and infants are not accommodated.
- Family Pool Villa: maximum 5 total; maximum 4 adults; up to 3 children subject to bedding.
- Dalisara House: maximum 6 total; maximum 4 adults; up to 4 children subject to bedding.

Infants count toward physical occupancy. The family supplement applies to children beyond the category's two-child included threshold, subject to occupancy. Multi-accommodation parties are directed to the non-sending Contact & Reservations information route.

## 13. DATE / MINIMUM STAY

Night enumeration is check-in inclusive and check-out exclusive. Each night receives its own Green, High, or Festive season, enabling cross-season pricing. Check-in-season minimums apply, and any stay containing a Festive night receives the stricter five-night overlay. Maximum simulated online stay is 14 nights. Tests cover season boundaries, leap/calendar validity, checkout order, Green→High, High→Festive, Festive invalid/valid, and maximum-stay rejection.

## 14. PRICING

Every night uses the chosen category's exact seasonal rate. Cross-season stays sum their constituent nights. Advance Purchase discounts accommodation by 15%; Stay Longer discounts accommodation by 10% and requires at least five nights; Flexible has no discount. Discounts never reduce the child supplement. One chargeable child-night is `₱2,500`, producing `₱10,000` across four nights in the canonical family example.

Money is represented as whole Philippine pesos. Percentage calculations fail closed if they cannot reconcile to whole pesos. The final total equals accommodation subtotal minus accommodation discount plus supplement. Add-ons were not implemented because no exact approved Phase 5 add-on selection, role, and price were authorized; optional services remain excluded from the booking total.

## 15. CANONICAL NUMERIC TESTS

All required exact-value tests pass:

- Shore Pavilion, 12–16 October, Flexible: `₱128,000`; fictional deposit `₱64,000`; remaining `₱64,000`.
- Same stay, Advance Purchase: `₱108,800`; fictional prepayment `₱108,800`; remaining `₱0`.
- Shore Green→High, 30 October–2 November: `₱102,500` accommodation subtotal.
- Shore High→Festive, 19–24 December: `₱212,500` accommodation subtotal.
- Family Pool Villa, 2 adults + 3 children, four Green nights: `₱228,000` accommodation + `₱10,000` supplement = `₱238,000`; fictional deposit and remaining balance `₱119,000` each.

## 16. POLICY

Flexible and Stay Longer use a 50% fictional deposit with the remaining 50% due at the 14-day boundary. Advance Purchase uses 100% fictional prepayment, is non-refundable, allows no changes, and leaves no balance. The cancellation/payment boundary is exactly 14 calendar days before check-in using date-only arithmetic; for 12 October 2026 it is 28 September 2026. Split amounts must reconcile exactly to whole pesos or pricing fails closed.

## 17. BOOKING JOURNEY

Implemented end to end:

`Search → Results → Select → Configure → Guest Details → Review → Simulated Confirmation`

Search commits shareable criteria. Results show available, unavailable, and ineligible category states with reasons. Select creates only a safe local draft. Configure presents all three policies and a fully reconciled summary. Guest Details collects minimal transient fields. Review shows every current choice, guest value, amount, and simulation boundary. Confirmation creates a random ephemeral `DAL-SIM-…` reference, explicitly states that nothing was reserved or paid, and clears guest/draft state.

## 18. GUEST FORM

Fields are full name and email (required) plus phone (optional). This is the smallest plausible review-step set; no address, nationality, identity document, payment, marketing choice, special-category data, or free-text message was added. React Hook Form was not required for three controlled fields.

Zod trims values, requires a usable name, validates an international-friendly email, and permits a conservative international phone-character set/length without pretending to validate carrier ownership. Invalid submission focuses a main-content error summary, preserves valid values, marks fields with `aria-invalid`, links field messages, and supports correction. Values remain only in memory and are deliberately lost on refresh.

## 19. APPLICATION STATES

Implemented: initial search, valid results, mixed available/unavailable/ineligible results, no results, invalid/missing/malformed URL, invalid dates, minimum/Festive/max-stay errors, occupancy failure, configure, ineligible rate plan, guest form, guest validation error, review, refresh-safe fallback, corrupt session recovery, changed-search invalidation, direct-confirmation recovery, local route error recovery, preparing/hydration fallback, simulated confirmation, completion, and restart.

Network failure is `N/A` for the booking utility because it makes no availability, reservation, payment, message, or guest-data network request. Static asset/document failure remains a general hosting concern for Phase 8, not an invented booking API state. No empty add-on/filter/comparison states exist because those optional features are not implemented.

## 20. PRIVACY LEAKAGE TEST

The automated sentinel `PHASE5-PII-SENTINEL-DO-NOT-PERSIST` passed. It was absent from:

- current and historical URL values;
- `sessionStorage`;
- `localStorage`;
- cookies;
- all observed HTTP request URLs and post data;
- application/browser console output.

The test also confirms all observed request origins remain `http://127.0.0.1:3100`. Static source inspection finds no `fetch`, XHR, Beacon, WebSocket, or localStorage call in the functional implementation. Browser autofill is controlled by the user's browser and is disclosed on Privacy; the application does not intentionally persist it.

## 21. ACCESSIBILITY

- Keyboard: full search-to-confirmation journey passes without pointer input; Back/edit/restart paths remain controls or links.
- Focus: skip link and focus indicators are retained; step headings receive focus after transitions; search and guest error summaries receive focus after validation.
- Announcements: polite status regions report restoration, invalidation, results counts, and local completion; errors use alerts.
- Touch: controls retain at least the established usable target treatment; mobile native date/number/email/tel inputs are used.
- Axe: representative search, results, form, review, and confirmation states have no serious or critical findings in Chromium, Firefox, or WebKit.
- Forced colors: representative journey checks pass in Playwright.
- Reflow: 320 CSS-pixel, text-spacing, and 200%/400%-equivalent viewport tests pass without horizontal overflow.
- Actual zoom: `NOT AVAILABLE IN THIS RUN`. Chrome was connected for live DOM verification, but OS-level browser-window control returned no controllable window. No viewport result is misreported as native zoom. The previously owner-approved Phase 4 native 200%/400% site-shell evidence remains historical evidence, not Phase 5 functional proof.
- Screen reader: `NOT AVAILABLE`; semantic HTML, accessible names, focus behavior, live regions, and axe were automated, but no claim of VoiceOver/NVDA operation is made.
- Software keyboard: `NOT AVAILABLE`; mobile input types and 390×844 layout were verified, but no claim of a real iOS/Android keyboard session is made.

## 22. RESPONSIVE FUNCTIONAL QA

- Mobile `390×844` plus focused `320` CSS-pixel reflow: full search, results, configure, guest, validation, review, confirmation, no-results, and Festive recovery retain content, step context, summary, actions, and no horizontal overflow.
- Tablet `768×1024`: search, results, configure, guest, validation, and review use the approved intermediate composition without compressed desktop columns.
- Desktop `1440×900`: the functional surfaces preserve accepted hierarchy, spacing, typography, and shell behavior while using the wider two-column transaction layout.

Automation covers mobile/tablet/desktop plus 360, 390, 768, 1366, and 1440 widths across the broader regression suite. Twenty-three candidate screenshots were directly generated and representative desktop/tablet/mobile states were visually inspected.

## 23. BOOKING UTILITY TEST

`READY FOR OWNER FUNCTIONAL RE-REVIEW`.

The implementation readiness checks pass for domain behavior, deterministic availability, occupancy, dates, pricing, policy, URL/session precedence, invalidation, privacy, validation, recovery, keyboard, responsive states, forced colors, axe, unit tests, E2E, and owner evidence. Performance is measured and transparently unresolved. Actual Phase 5 native zoom, screen-reader software, and real mobile software keyboard were unavailable, so those are explicitly not claimed. This is readiness for owner review, not self-approval or Phase 5 closure.

## 24. UNIT TESTS

Vitest: `5` files, `54` tests, all passed. Coverage areas include date parsing/enumeration/boundaries; every category's occupancy; child supplement; all rate plans; whole-peso reconciliation; deposits/prepayment/balance/cancellation; exact canonical totals; deterministic availability; URL schemas; guest schemas; session versions; corruption; precedence; reconciliation; and dependent-state invalidation.

## 25. E2E TESTS

Focused Phase 5 Playwright: `48 passed` across Chromium, Firefox, and WebKit (`16` scenarios per engine). Scenarios cover the complete journey, canonical direct URLs, malformed/unsupported/invalid URLs, Festive/occupancy/no-results states, rate plans, guest validation/focus, refresh, URL/session precedence, corrupt session, Back/Forward, invalidation, restart, direct confirmation, PII sentinel, keyboard-only completion, responsive/text-spacing/forced-colors, and axe.

Full regression after implementation: `133 passed`, `2 skipped` in `1.6 min`; the two skips are the pre-existing non-Chromium screenshot-only cases. All Phase 3, Phase 4, and Phase 5 behavioral checks passed.

## 26. PRIVACY / SIMULATION BOUNDARY

Confirmed: no reservation is created; no payment method is requested or charged; no message or hotel enquiry is sent; no guest PII is persisted by the application; no guest PII is operationally transmitted; no backend, database, real inventory, CRM, CMS, payment provider, analytics service, or other external operational vendor is connected. Confirmation is local, fictional, ephemeral, and non-consequential.

## 27. PERFORMANCE CONDITIONS

Two evidence sets were captured from a locally served Next.js production build on 22 August 2026:

1. `scripts/measure-phase5.mjs`: Chromium, fresh context per state, cache disabled, no network/CPU throttling, mobile `390×844` and wide `1440×900`, 1.2-second observation window, local origin only. These are diagnostic transfer/runtime observations, not field Web Vitals.
2. Lighthouse `13.4.1`: `/stays`, default mobile profile (`412×823`, DPR `1.75`, emulated mobile user agent), simulated `150 ms` RTT / `1,638.4 Kbps` throughput and `4×` CPU slowdown, storage reset/cold cache, five independent production runs. Reports retain fetch time and user agent.

## 28. PERFORMANCE RESULTS

Local cold-cache diagnostics:

| State | Mobile transfer | Wide transfer | JS | CLS | TBT | observed LCP range |
|---|---:|---:|---:|---:|---:|---:|
| Search | 389,276 B | 651,420 B | 218,523 B | 0 | 0 ms | 36–72 ms |
| Results | 389,276 B | 651,420 B | 218,523 B | 0 | 0 ms | 32–36 ms |
| Configure | 260,605 B | 260,605 B | 215,653 B | 0 | 0 ms | 20 ms |

All observed resource origins were local. Client JavaScript is constrained to the search and journey islands, but it remains the dominant non-image transfer and should be reassessed in Phase 8. No performance pass is inferred from the short unthrottled LCP observations.

## 29. STAYS LCP

- Previous Phase 4 median: `2.5346448 s`.
- New five-run results: `2.8238682`, `2.7598974`, `2.76024245`, `2.7604953`, and `2.75934545 s`.
- New median: `2.76024245 s`.
- New worst: `2.8238682 s`.
- Performance score: `96` in all five runs; median FCP `0.9048283 s`; CLS `0`; median TBT `1.5 ms`.
- Approved LCP target: `≤2.5 s`.

`TEMPORARY STAYS PERFORMANCE EXCEPTION - OWNER ACCEPTED / UNRESOLVED`.

The new median is `0.22559765 s` slower than Phase 4 and `0.26024245 s` above target. The exception is not resolved, the target is unchanged, and remeasurement/optimization remains required in Phase 8. Phase 5 does not hide or redefine the accepted exception.

## 30. OPTIONAL FEATURES

- CMS: deferred; no approved need and no external content system.
- Comparison: deferred; result cards expose comparable facts without adding a separate comparison tool.
- Map: deferred; no functional-booking requirement or approved map vendor.
- External vendors: none implemented.
- Filters: not implemented because five deterministic categories remain understandable without extra state.
- Add-ons: not implemented because exact Phase 5 selection, price, and booking role are unresolved.

## 31. IMPLEMENTED DECISIONS PENDING OWNER APPROVAL

Owner review is requested for these implemented choices:

- Flexible is the initially selected rate because it is least restrictive.
- The minimal guest set is full name, email, and optional phone; React Hook Form is unnecessary.
- The session draft is version `1` and contains only safe search/selection/rate/step fields.
- The explicit no-results fixture is 1–4 September 2026; the Shore-unavailable scenario is 10–13 November 2026.
- Results use no filters, comparison mode, map, add-ons, CMS, or external vendor.
- Local confirmation uses an ephemeral random `DAL-SIM-…` reference and clears the draft/PII.

None of these were promoted to `docs/APPROVED_DECISIONS.md`.

## 32. OWNER REVIEW EVIDENCE

- Screenshots: `23` candidate PNGs under `artifacts/phase5-owner-review/`, named by desktop/tablet/mobile and state. They cover every minimum requested state at normal scale and are marked `CANDIDATE - PENDING OWNER FUNCTIONAL APPROVAL` in the evidence README.
- Performance: five Lighthouse JSON reports plus one functional transfer/runtime JSON report in the evidence `performance/` directory.
- Recording: not captured; it was optional.
- Manual script: `docs/PHASE_5_OWNER_MANUAL_TEST_SCRIPT.md`, containing deterministic A–H scenarios and complete journey/recovery checks.

No older Phase 3/4 candidate/reference evidence was overwritten or promoted to a new baseline.

## 33. BUILD / VALIDATION

Successful commands/results:

- `pnpm typecheck` — passed.
- `pnpm lint` — passed.
- `pnpm build` — passed; 23 static/SSG pages generated.
- `pnpm test:unit` — 5 files / 54 tests passed.
- `pnpm exec playwright test tests/phase5.spec.ts` — 48 passed across three engines.
- `pnpm test:e2e` — 133 passed, 2 intentional skips across the full Phase 3–5 suite.
- `pnpm audit --prod` — no known vulnerabilities.
- `pnpm capture:phase5` — 23 screenshots generated.
- `pnpm measure:phase5` — six local state/viewport records generated.
- Five `pnpm dlx lighthouse@13.4.1` production runs — completed and retained.
- Live connected Chrome DOM inspection — results heading and Select Shore Pavilion were visible; no warning/error console entries were observed.
- `git diff --check` — passed.
- Static forbidden-network scan — no fetch/XHR/Beacon/WebSocket/localStorage code in the Phase 5 functional paths.

No test, zoom, screen-reader, or software-keyboard result is claimed beyond what actually ran.

## 34. KNOWN LIMITATIONS

- Phase 5 still requires explicit owner functional re-review and approval.
- Stays median Lighthouse LCP is `2.76024245 s`, above the unchanged `≤2.5 s` target; the accepted temporary exception remains unresolved.
- Actual native Phase 5 functional zoom could not be completed because OS-level control found no controllable Chrome window. Equivalent reflow checks pass but are not mislabeled as actual zoom.
- VoiceOver/NVDA and a real iOS/Android software keyboard were unavailable.
- Availability and confirmation are intentionally deterministic/local simulations, not operating systems.
- Past-date behavior, exact add-ons, CMS, comparison, map, external vendors, production headers/CSP, hosting, analytics, and consequential integrations remain intentionally unresolved or deferred.

## 35. UPDATED PHASE STATUS

- Phase 1: `COMPLETE`
- Phase 2: `COMPLETE`
- Phase 3: `COMPLETE`
- Phase 4: `COMPLETE`
- Phase 5: `IN PROGRESS - OWNER FUNCTIONAL RE-REVIEW PENDING`
- Phase 6: `NOT STARTED`
- Phase 7: `NOT STARTED`
- Implementation: `IN PROGRESS`

Phase 5 is not self-approved or closed.

## 36. GIT STATUS

- Branch: `main`.
- Repository: unborn branch with no commits.
- Working tree: all project files remain untracked/uncommitted, consistent with the existing local bootstrap state.
- Remotes: none.
- Commit: none created.
- Push: none.
- Pull request: none.
- Deployment/publication: none.
- DNS, analytics, monitoring, CRM, payment, reservation, email, and vendor accounts: unchanged/not created.

## 37. NEXT ACTION

`OWNER FUNCTIONAL RE-REVIEW OF PHASE 5 BOOKING JOURNEY`

Use `docs/PHASE_5_OWNER_MANUAL_TEST_SCRIPT.md` and the candidate evidence under `artifacts/phase5-owner-review/`. Do not begin Phase 6. Do not self-close Phase 5.

---

# Phase 5 Surgical Correction Pass — 22 August 2026

This section appends correction evidence to the original Phase 5 record. It does not rewrite the historical implementation or close Phase 5.

## 38. START GATE AND SCOPE

- Phase 5 remained `IN PROGRESS - OWNER FUNCTIONAL RE-REVIEW PENDING` when this pass began.
- Phase 6 and Phase 7 remained `NOT STARTED`.
- The correction stayed limited to approved transfer add-ons, the missing core property map, complete budget evidence, one Stays LCP investigation/correction, tests, candidate evidence, and documentation.
- `docs/APPROVED_DECISIONS.md` was not modified.

## 39. TRANSFER ADD-ONS AND PRICING PIPELINE

The pure typed booking domain now supports exactly three explicit states:

- No transfer: `₱0`, selected by default.
- Puerto Princesa private transfer: `₱9,500` one way for `1–4` guests; `₱13,500` one way for `5–8` guests.
- San Vicente pickup: `₱2,500` one way per vehicle.

No transfer quantity, return journey, additional route, or invented price was added. The selected non-sensitive transfer identifier is deliberately persisted in version `2` session state; guest PII remains memory-only.

The authoritative pipeline is implemented and displayed as separate amounts in this order:

1. accommodation subtotal;
2. accommodation-only rate-plan discount;
3. child supplement;
4. one-way transfer add-on;
5. final total;
6. fictional due-now and remaining-balance amounts when policy reconciliation is available.

Accommodation discounts never apply to transfer prices. Configure, Review, and Confirmation display the selected transfer separately.

## 40. MONEY RECONCILIATION GAP

The mandated Shore Pavilion fixture for 12–16 October 2026, two adults, Flexible, and Puerto Princesa transfer preserves an authoritative `₱137,500` final total and surfaces:

`PRICING POLICY DECISION REQUIRED - ODD-PESO 50/50 SPLIT`

No rounding rule and no recipient for an extra peso was invented. The fictional deposit and remaining-balance calculations are withheld as `Decision required`; only progression from that unresolved Configure state is stopped. Selecting a reconciled plan continues the local journey.

There is a source inconsistency requiring owner resolution: `₱137,500 ÷ 2` is arithmetically `₱68,750`, a whole-peso split. The explicit surgical instruction nevertheless classifies this exact fixture as unresolved, so the application records the requested gate transparently instead of silently substituting a different rule or total.

## 41. PROPERTY MAP

`IMPLEMENTED MINIMAL CORE EXPERIENCE`

Repository inspection found textual property-orientation copy but no qualifying illustrated map. The approved Foundation Brief classifies the illustrated fictional Dalisara property map as core. Our Place now contains the smallest appropriate static/local experience:

- semantic responsive SVG in the existing visual language;
- canonical zones A–I: Arrival Grove, Grove Quarter, Family Garden, Social Heart, Shore Line, Pool Villa Garden, Quiet North, Dalisara Houses, and Service Edge;
- a complete structured text alternative;
- explicit fictional/internal and not-to-scale boundaries;
- no real coordinates, parcel boundary, address, business pin, external map SDK, geolocation API, or mapping library.

The narrow SVG pans within its own framed region while the page and complete text alternative reflow normally.

## 42. COMPLETE PERFORMANCE BUDGET EVIDENCE

Conditions: local production build, Chromium, cache disabled, no throttling, 1.2-second observation window, same-origin only. The following representative records are the mobile Stays/Search state and mobile Plan/Configure transaction state. Initial and automatic-background transfer were recorded separately.

| Category | Stays / Search | Plan / transaction | Approved budget | Status |
| --- | ---: | ---: | ---: | --- |
| Initial transfer | `324,912 B` | `266,272 B` | `≤1,048,576 B` | pass / pass |
| Client JS | `153,614 B` | `220,747 B` | `≤225,280 B` | pass / pass |
| CSS | `12,131 B` | `12,131 B` | reported | recorded |
| Fonts | `29,056 B` | `29,056 B` | `≤163,840 B` | pass / pass |
| Relevant initial image | `122,976 B` | `0 B` | LCP image `≤256,000 B` | pass / not applicable |
| LCP image | none; LCP is text | none; LCP is text | `≤256,000 B` | not applicable |
| Third-party client JS | `0 B` | `0 B` | `0 B` | pass / pass |
| Initial requests | `15` | `15` | reported | recorded |
| Observed requests | `15` | `15` | reported | recorded |
| Automatic background transfer | `0 B` | `0 B` | reported separately | pass / pass |
| Origins | `1` local origin | `1` local origin | no third party | pass / pass |

Wide Stays/Search also remains under the total budget at `587,056 B`; its initial images total `385,120 B`, but no image is the LCP element and the approved `≤250 KiB` constraint is specifically an LCP-image budget. The JSON evidence preserves every viewport/state value rather than treating this distinction as an unqualified image-budget pass.

## 43. STAYS LCP INVESTIGATION AND TARGETED CORRECTION

The Phase 4 and original Phase 5 Lighthouse sets are comparable: Lighthouse `13.4.1`, mobile simulated throttling, local production build, cold/default storage behavior, and `/stays`.

The LCP element did not change: `<h1>A place for the way you stay.</h1>`. Observed element render timing stayed effectively stable (`~93 ms` Phase 4 versus `~95 ms` representative Phase 5), fonts still completed early, CLS remained `0`, and CSS/render-blocking conditions were materially similar. The regression appeared in Lighthouse's simulated metric alongside the Phase 5 functional client island: one extra script, approximately `22.6 KB` more total transfer, `46` more tasks in the representative comparison, and higher main-thread/bootup estimates. The Stays bundle also contained the full Zod validation runtime.

One safe targeted correction was made: Stays search and safe-session parsing now use small typed dependency-free guards with the same fail-closed contract and tests. Guest-detail validation on the transaction route continues using approved Zod. The rebuilt Stays island contains no Zod code. No Phase 4 composition, typography, imagery, spacing system, or responsive art direction was redesigned.

## 44. NEW FIVE-RUN LIGHTHOUSE RESULTS

Lighthouse version: `13.4.1`. LCP runs:

1. `2.53716905 s`
2. `2.53358405 s`
3. `2.537708 s`
4. `2.53365895 s`
5. `2.53684525 s`

- Previous Phase 4 median: `2.5346448 s`
- Previous Phase 4 worst: `2.53883775 s`
- Previous Phase 5 median: `2.76024245 s`
- Previous Phase 5 worst: `2.8238682 s`
- New median: `2.53684525 s`
- New worst: `2.537708 s`
- LCP element: `<h1>A place for the way you stay.</h1>`
- New median CLS: `0`
- New median TBT: `1.5 ms`
- Approved LCP target: `≤2.5 s`

Status: `TEMPORARY STAYS PERFORMANCE EXCEPTION REMAINS`.

The Phase 5 regression was removed and behavior returned to the Phase 4 evidence band, but the unchanged target is still missed by approximately `37 ms` at the median. The existing temporary exception is not promoted to a pass.

## 45. ZOOM, REFLOW, ACCESSIBILITY, AND PRIVACY

- 200% actual browser zoom: `NOT AVAILABLE`.
- 400% actual browser zoom: `NOT AVAILABLE`.
- Required record: `ACTUAL PHASE 5 BROWSER ZOOM NOT AVAILABLE`.
- 320 CSS-pixel reflow: `PASS`.
- WCAG text spacing: `PASS`.
- Forced colors, keyboard journey, and representative serious/critical Axe checks: `PASS` in the focused suite.

The Chrome extension connected and opened the local route, but true native zoom could not be established and measured before active user browser control superseded the temporary session. No browser setting was left changed and no equivalent check is mislabeled as actual zoom.

Transfer implementation introduced no new PII field, PII persistence, guest-data transmission, operational transport integration, external request, cookie, local storage entry, analytics event, or third-party origin. The PII sentinel remained absent from URLs, storage, cookies, console messages, and request payloads. Static functional-path scanning found no fetch, XHR, Beacon, WebSocket, or localStorage implementation.

## 46. TESTS AND VALIDATION

- `pnpm typecheck` — passed.
- `pnpm lint` — passed.
- `pnpm build` — passed; 23 static/SSG pages generated.
- `pnpm test:unit` — 5 files / 58 tests passed.
- `pnpm exec playwright test tests/phase5.spec.ts` — 63/63 passed across Chromium, Firefox, and WebKit.
- `pnpm test:e2e` — 148 passed, 2 intentional screenshot-only skips across the complete Phase 3–5 suite.
- `pnpm audit --prod` — no known vulnerabilities.
- `pnpm measure:phase5` — six complete route/state/viewport budget records generated.
- Five cached `lighthouse@13.4.1` cold/default mobile production runs — completed and retained.
- `pnpm capture:phase5:surgical` — five focused candidate PNGs generated.
- Automated route matrices reported no page/console errors on the covered routes.
- `git diff --check` — passed after the final documentation update.

## 47. OWNER-REVIEW EVIDENCE AND MANUAL SCRIPT

The original 23 screenshots remain intact. Five new focused candidates were added without broad regeneration:

- `surgical-desktop-configure-transfer.png`
- `surgical-desktop-review-transfer.png`
- `surgical-desktop-confirmation-transfer.png`
- `surgical-desktop-property-map.png`
- `surgical-mobile-property-map.png`

Five `stays-mobile-surgical-run-*.json` Lighthouse reports and the refreshed `transfer-and-runtime.json` are under `artifacts/phase5-owner-review/performance/`. All remain `CANDIDATE - PENDING OWNER FUNCTIONAL APPROVAL`; none is a permanent baseline.

The owner manual script now contains transfer checks A–E, the odd-split decision gap, version `2` transfer restoration, Review/Confirmation reconciliation, and the property-map boundary check.

## 48. IMPLEMENTED CHOICES PENDING OWNER APPROVAL

- explicit `No transfer` default;
- approved Puerto Princesa and San Vicente one-way transfer selection and separate presentation;
- non-sensitive transfer persistence in session schema version `2`;
- fail-closed progression for the explicitly unresolved `₱137,500` Flexible fixture;
- minimal static/local A–I property map on Our Place;
- dependency-free Stays search/session guards as the single targeted LCP correction.

`docs/APPROVED_DECISIONS.md` remains unchanged.

## 49. KNOWN LIMITATIONS AND STATUS

- Phase 5 still requires explicit owner functional re-review and approval.
- The `₱137,500` split instruction conflicts with arithmetic and requires an owner policy/source decision; no rounding behavior exists.
- The unchanged `≤2.5 s` Stays LCP target remains missed by approximately `37 ms` at the new median.
- Actual native 200%/400% Phase 5 zoom, VoiceOver/NVDA, and a real mobile software keyboard were unavailable; automated reflow, text-spacing, keyboard, forced-colors, and Axe evidence is retained without overstating it.
- Availability, transfer selection, payment amounts, and confirmation remain deterministic local portfolio simulation only.

Phase status remains:

- Phase 1: `COMPLETE`
- Phase 2: `COMPLETE`
- Phase 3: `COMPLETE`
- Phase 4: `COMPLETE`
- Phase 5: `IN PROGRESS - OWNER FUNCTIONAL RE-REVIEW PENDING`
- Phase 6: `NOT STARTED`
- Phase 7: `NOT STARTED`
- Implementation: `IN PROGRESS`

## 50. EXACT NEXT ACTION

`OWNER FUNCTIONAL RE-REVIEW OF PHASE 5 BOOKING JOURNEY`

Do not begin Phase 6. Do not self-close Phase 5.

## 51. 50/50 RECONCILIATION CORRECTION — 22 AUGUST 2026

This section corrects and supersedes the arithmetic finding in Sections 40, 45, 47, 48, and 49 while preserving those sections as historical chronology. The earlier surgical pass incorrectly classified `₱137,500` as requiring a fractional-peso decision.

Correct arithmetic is:

`₱137,500 ÷ 2 = ₱68,750`

Therefore, for the canonical Shore Pavilion scenario from 12–16 October 2026 with two adults, Flexible, and a Puerto Princesa arrival transfer:

- accommodation subtotal: `₱128,000`;
- transfer: `₱9,500`;
- final total: `₱137,500`;
- fictional deposit: `₱68,750`;
- remaining balance: `₱68,750`;
- progression: valid through Guest Details, Review, and Simulated Confirmation;
- warning or owner pricing-policy decision: none.

The erroneous total-specific exception was removed. Only an authoritative odd integer satisfying `finalTotal % 2 !== 0` can enter the retained defensive unresolved branch. No rounding rule was added.

## 52. WHOLE-PESO 50/50 RECONCILIATION

`WHOLE-PESO 50/50 RECONCILIATION: PASS`

`NO CURRENT CANONICAL PRICING-POLICY GAP`

The finite invariant matrix covered:

- every accommodation Green, High, and Festive nightly rate;
- applicable stay lengths from 2 through 14 nights;
- representative single-season stays and Green→High, High→Festive, Festive→High, and High→Green transitions;
- every supported chargeable-child count: zero, one, and two;
- no transfer and approved transfer values `₱2,500`, `₱9,500`, and `₱13,500`, including a valid five-person single-accommodation case;
- Flexible and eligible Stay Longer selections.

Every resulting canonical final total was even and reconciled exactly as equal whole-peso halves. Non-divisible canonical results discovered: `NONE`. Advance Purchase was excluded because its approved rule is 100% fictional prepayment.

The explicit regression asserts `137500 % 2 === 0`, `68750 + 68750 === 137500`, reconciled status, no policy gap, and valid progression. The genuine-odd defensive branch remains implementation protection only and is not presented as Dalisara canon or an owner scenario.

## 53. CORRECTED FUNCTIONAL VERIFICATION

- Canonical Configure → Guest Details → Review → Simulated Confirmation E2E: passed with `₱137,500`, `₱68,750`, and `₱68,750`, with no decision-required state.
- Vitest: `5` files / `58` tests passed.
- Focused Phase 5 Playwright: `63/63` passed across Chromium, Firefox, and WebKit.
- Complete Phase 3–5 Playwright regression: `148` passed, `2` intentional screenshot-only skips.
- PII sentinel: passed; synthetic guest values were absent from URLs, query strings, session/local storage, application-created cookies, request payloads, and logs.
- Representative 320 CSS-pixel reflow, WCAG text spacing, forced colors, keyboard operation, and serious/critical Axe checks: passed.

## 54. PROPERTY-ORIENTATION GOVERNANCE AND PROVENANCE

`IMPLEMENTED FROM APPROVED MAP DIRECTION - SPECIFIC IMPLEMENTATION PENDING OWNER VISUAL APPROVAL`

The general fictional hospitality-orientation direction remains approved. The specific SVG composition, proportions, placement, scale, labels, line treatment, visual styling, and responsive rendering remain pending owner visual review and were not added to `docs/APPROVED_DECISIONS.md`.

Stable asset `DAL-P5-MAP-001` is recorded in `docs/ASSET_PROVENANCE.md` and `docs/IMAGE_USAGE_MATRIX.md` as `ILLUSTRATION - FICTIONAL DALISARA PROPERTY ORIENTATION`, created in-project from approved fictional Dalisara internal geography. It has no real coordinates, parcel, cadastral claim, street address, business pin, external map SDK, geolocation API, or operating-property claim.

The SVG uses only the approved A–I zone labels. It provides a concise accessible title and relationship description, followed by a complete structured A–I textual equivalent in ordinary semantic page content; this separates the diagram overview from the detailed zone descriptions without confusing repeated label-by-label announcements. Relationships do not depend on color alone, and the page remains coherent if the SVG is unavailable. The responsive frame does not create page-level horizontal overflow.

## 55. REFRESHED OWNER-REVIEW EVIDENCE

Seven corrected transfer candidates were generated at normal scale:

- `artifacts/phase5-owner-review/final-correction-desktop-configure-transfer.png`
- `artifacts/phase5-owner-review/final-correction-mobile-configure-transfer.png`
- `artifacts/phase5-owner-review/final-correction-desktop-review-transfer.png`
- `artifacts/phase5-owner-review/final-correction-tablet-review-transfer.png`
- `artifacts/phase5-owner-review/final-correction-mobile-review-transfer.png`
- `artifacts/phase5-owner-review/final-correction-desktop-confirmation-transfer.png`
- `artifacts/phase5-owner-review/final-correction-mobile-confirmation-transfer.png`

Two property-orientation candidates were generated with surrounding About / Our Place context:

- `artifacts/phase5-owner-review/final-correction-desktop-property-map.png`
- `artifacts/phase5-owner-review/final-correction-mobile-property-map.png`

Transfer captures are `CANDIDATE - PENDING OWNER FUNCTIONAL APPROVAL`. Property-orientation captures are `CANDIDATE - PENDING OWNER VISUAL APPROVAL`. None is a permanent visual-regression baseline. The original 23 candidates and five historical surgical candidates remain intact; the final-correction set supersedes the historical transfer arithmetic for owner review. No recording was captured; the deterministic procedure is `docs/PHASE_5_OWNER_MANUAL_TEST_SCRIPT.md`.

## 56. ACTUAL BROWSER ZOOM

`ACTUAL PHASE 5 200% BROWSER ZOOM: NOT AVAILABLE - OWNER MANUAL VERIFICATION REQUIRED`

`ACTUAL PHASE 5 400% BROWSER ZOOM: NOT AVAILABLE - OWNER MANUAL VERIFICATION REQUIRED`

Google Chrome native zoom was attempted using the Phase 4 method, but active user browser control superseded the temporary controlled session before a native zoom level could be established and verified. No CSS zoom, transform, viewport resize, or screenshot scaling was mislabeled as native zoom, and no browser setting was left changed. At that checkpoint, formal Phase 5 closeout remained pending owner manual 200% / 400% verification. Section 62 records the later owner manual pass and supersedes this historical limitation. Automated 320 CSS-pixel reflow and WCAG text-spacing checks remained `PASS` after the arithmetic correction.

## 57. RETAINED PERFORMANCE AND BUDGET EVIDENCE

- Phase 4 Stays median: `2.5346448 s`
- Previous Phase 5 regression: `2.76024245 s`
- Post-surgical Phase 5 median: `2.53684525 s`
- Post-surgical worst: `2.537708 s`
- Approved target: `≤2.5 s`
- Status: `TEMPORARY STAYS PERFORMANCE EXCEPTION REMAINS`

The arithmetic-only correction did not materially change Stays critical rendering or bundle composition, so no unnecessary LCP optimization or resource-budget cycle was run.

- Stays/Search initial transfer: `324,912 B`; client JS: `153,614 B`; fonts: `29,056 B`; third-party client JS: `0 B`.
- Plan/transaction initial transfer: `266,272 B`; client JS: `220,747 B`; fonts: `29,056 B`; third-party client JS: `0 B`.
- Transaction JS ceiling: `225,280 B`.
- Status: `PASS - LIMITED HEADROOM`.
- Phase 6 watch item: `TRANSACTION CLIENT JS HAS LIMITED REMAINING HEADROOM`.

## 58. FINAL VALIDATION

- `pnpm test:unit` — passed, `5` files / `58` tests.
- `pnpm exec playwright test tests/phase5.spec.ts` — passed, `63/63` across Chromium, Firefox, and WebKit.
- `pnpm test:e2e` — passed, `148` tests with `2` intentional screenshot-only skips.
- `pnpm typecheck` — passed.
- `pnpm lint` — passed.
- `pnpm build` — passed; `23` pages generated.
- `pnpm audit --prod` — passed; no known vulnerabilities found.
- `pnpm capture:phase5:surgical` — passed; nine refreshed candidate PNGs generated.
- `git diff --check` — passed; the repository remains an uncommitted, all-untracked unborn branch, so this is a whitespace check rather than comparison to a committed baseline.

## 59. HISTORICAL PRE-CLOSEOUT APPROVAL STATE AND LIMITATIONS

At this pre-closeout checkpoint, the Phase 5 booking journey as a whole and the specific A–I property-orientation SVG implementation remained pending owner approval. Section 62 records their later approval and supersedes this historical review state. `docs/APPROVED_DECISIONS.md` had not yet been modified.

Limitations recorded at that checkpoint were:

- owner functional approval is pending;
- specific property-orientation implementation visual approval is pending;
- native Phase 5 200% / 400% manual zoom verification is pending;
- the Stays median remains approximately `37 ms` above target;
- screen-reader and physical-device verification were unavailable;
- transaction client JS has limited remaining headroom;
- availability, transfers, payments, and confirmation remain deterministic local portfolio simulation only.

The corrected `₱137,500` split is not a limitation or pending decision.

## 60. HISTORICAL PRE-CLOSEOUT STATUS AND NEXT ACTION

- Phase 1: `COMPLETE`
- Phase 2: `COMPLETE`
- Phase 3: `COMPLETE`
- Phase 4: `COMPLETE`
- Phase 5: `IN PROGRESS - OWNER FUNCTIONAL RE-REVIEW PENDING`
- Phase 6: `NOT STARTED`
- Phase 7: `NOT STARTED`
- Implementation: `IN PROGRESS`

`OWNER FUNCTIONAL RE-REVIEW OF PHASE 5 BOOKING JOURNEY`

AND:

`OWNER VISUAL REVIEW OF THE SPECIFIC A–I PROPERTY MAP IMPLEMENTATION`

`OWNER MANUAL 200% / 400% PHASE 5 ZOOM VERIFICATION REQUIRED BEFORE FORMAL PHASE 5 CLOSEOUT`

Do not begin Phase 6. Do not self-close Phase 5.

## 61. OWNER REVIEW UX CORRECTION — 22 AUGUST 2026

This narrow presentation correction preserves deterministic availability, the authoritative pricing domain, native date inputs, and the existing booking architecture:

- Result counts now identify available accommodation types rather than implying a live count of physical rooms or stays. Empty and supporting copy use the same category-level distinction.
- Each available result now gives the exact searched accommodation subtotal primary prominence, followed by a single nightly rate only when every searched night has that rate. Cross-season results keep the exact subtotal primary and explicitly state that nightly rates vary by season. General Green / High / Festive rates remain secondary.
- Any deterministically applicable child supplement is shown separately on the result before configuration, preventing the accommodation subtotal from becoming a silent underquote.
- Committed result summaries now format dates for guests as `12 Oct 2026 – 16 Oct 2026`; ISO dates remain limited to native input values, URLs, parsing, domain state, and tests.

Canonical verification: Shore Pavilion, 12–16 October 2026, two adults, shows `₱128,000 accommodation for 4 nights` and `₱32,000 / night`, qualified as before rate-plan discounts and optional transfers. The Green→High 30 October–2 November result shows the exact `₱102,500` accommodation subtotal for three nights and does not reduce the mixed-season stay to one nightly rate.

Validation after the correction: typecheck and lint passed; Vitest passed `59/59`; focused Phase 5 Playwright passed `66/66` across Chromium, Firefox, and WebKit; the production build generated all `23` pages; desktop `1440×900` and mobile `390×844` rendered inspection found no pricing-wrap defect or horizontal overflow; and `git diff --check` passed. The full E2E suite was not rerun because shared booking behavior did not change.

At this correction checkpoint, Phase 5 remained `IN PROGRESS - OWNER FUNCTIONAL RE-REVIEW PENDING`, Phase 6 remained `NOT STARTED`, and `docs/APPROVED_DECISIONS.md` had not been modified. Section 62 supersedes that historical review state.

## 62. FINAL GOVERNANCE CLOSEOUT — 22 AUGUST 2026

This section supersedes the review-pending governance state recorded in the historical implementation and correction checkpoints above. Those checkpoints remain as chronology; they no longer describe the current Phase 5 approval state.

The owner approved:

- the Phase 5 booking journey and transaction UX;
- searched-stay pricing presentation;
- transfer flow and pricing;
- Guest Details, Review, and Simulated Confirmation;
- the responsive Phase 5 experience; and
- the specific A–I fictional property-map implementation.

Owner manual actual Chrome browser zoom verification passed:

- `200%: PASS` — Stays / Results, Configure, Guest Details with errors, and Review;
- `400%: PASS` — Results, Guest Details with errors, and Review.

The owner observed no page-level horizontal overflow, clipping, or overlap; fields and actions remained reachable; prices and booking summaries remained readable; focus remained usable; and no blocking zoom accessibility defect was present. No CSS zoom, transform, viewport resizing, screenshot scaling, or replacement automation is recorded as native zoom evidence.

Durable approval has been promoted to `docs/APPROVED_DECISIONS.md`. Candidate screenshots remain supporting, non-baseline evidence; no temporary screenshot path or test-detail inventory was promoted as a durable decision.

Carried forward without blocking Phase 5 closure:

- Stays post-surgical median: `2.53684525 s`;
- approved Stays target: `≤2.5 s`;
- status: `TEMPORARY STAYS PERFORMANCE EXCEPTION REMAINS`;
- transaction client JS: `220,747 B / 225,280 B`;
- status: `PASS - LIMITED HEADROOM`;
- Phase 6 watch item: avoid adding heavy client-side dependencies to the transaction surface;
- later QA: physical-device verification, screen-reader verification, and final Phase 8 performance/accessibility validation.

Final governance status:

- Phase 1: `COMPLETE`
- Phase 2: `COMPLETE`
- Phase 3: `COMPLETE`
- Phase 4: `COMPLETE`
- Phase 5: `COMPLETE - OWNER APPROVED`
- Phase 6: `NOT STARTED`
- Phase 7: `NOT STARTED`
- Implementation: `IN PROGRESS`

Exact next action: `PHASE 6 — MOTION & INTERACTION POLISH`.
