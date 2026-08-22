# Dalisara Phase 3 Static Composition Report

**Status:** `COMPLETE - OWNER APPROVED`
**Implementation date:** 22 August 2026
**Phase:** 3 — Static Composition

This report records the durable implementation decisions, validation evidence, owner-review correction history, final owner approval, and remaining limitations for Phase 3. Phase 3 is formally closed; its historical review states remain below as chronology.

## Route Intensity Profiles

| Route family | Visual intensity | Information density | Photography dominance | Interaction complexity | Phase 6 motion allowance | Rationale |
|---|---|---|---|---|---|---|
| Home | Very High | Moderate | Dominant | Low | Moderate | The primary discovery route establishes Dalisara through place, sequence, and hospitality while keeping planning paths clear. |
| Stays | High | High | Balanced | Low | Restrained | Accommodation discovery needs editorial distinction and strong comparative facts without becoming a catalogue grid. |
| Accommodation Detail | High | High | Balanced | Low | Restrained | Each stay requires spatial atmosphere and complete decision information in equal measure. |
| Dining | High | Moderate | Dominant | Minimal | Restrained | Food, material, and service context carry the sensory chapter while hours and venue distinctions stay explicit. |
| Wellness | Moderate | Moderate | Balanced | Minimal | Minimal | Quiet composition and readable non-medical service facts matter more than spectacle. |
| Experiences | High | High | Balanced | Low | Restrained | Varied activity stories need energy, but conditions and weather alternatives remain prominent. |
| Destination | High | Moderate | Dominant | Minimal | Restrained | Real place, weather, and long-horizon context lead while verified status and claim boundaries stay clear. |
| Getting Here | Low | High | Supporting | Minimal | Minimal | Practical, date-sensitive travel guidance and transfer facts require calm precision. |
| About | Moderate | Moderate | Balanced | Minimal | Minimal | Brand and property logic are expressed through material restraint rather than invented history or proof. |
| Accessibility | Low | High | Supporting | Minimal | None | Specific features and limitations must be readable, direct, and impossible to demote into fine print. |
| FAQ / Policies | Minimal | High | Supporting | Minimal | None | Dense approved policy information benefits from stable hierarchy and minimal visual interference. |
| Contact / Reservations | Low | Moderate | Supporting | Minimal | None | The non-delivering assistance boundary must be clear without simulating an operating contact service. |
| Privacy / Project Note | Minimal | High | Supporting | Minimal | None | Trust content requires maximum clarity and a restrained visual register. |
| Representative transaction shell | Low | High | Supporting | Low | Minimal | Static booking surfaces demonstrate progressive precision while remaining explicitly non-functional. |

## 1. Stack and package rationale

The implementation uses the approved static-first Next.js App Router and TypeScript direction. All authored route modules are Server Components; there are no Client Components, state stores, form libraries, animation packages, UI kits, icon libraries, CSS frameworks, analytics, embeds, or operational vendors. Native links and `details`/`summary` provide the only present interaction. This keeps core discovery content available as rendered HTML and defers booking behavior to Phase 5.

Zod, Vitest, and React Hook Form were not installed because Phase 3 contains no domain calculation, persisted state, validation contract, or sufficiently complex guest-details form. Latest TypeScript 7 and ESLint 10 were evaluated but not selected because the current Next.js toolchain's peer ranges are satisfied by TypeScript 6 and ESLint 9. `pnpm peers check` reports no issues.

## 2. Exact package versions

| Role | Package | Version |
|---|---|---:|
| Package manager | pnpm | 11.7.0 |
| Framework | next | 16.3.2 |
| UI runtime | react / react-dom | 19.2.8 |
| Language tooling | typescript | 6.0.3 |
| Lint | eslint / eslint-config-next | 9.39.5 / 16.3.2 |
| Browser QA | @playwright/test | 1.62.1 |
| Automated accessibility | @axe-core/playwright | 4.13.0 |
| Types | @types/node / @types/react / @types/react-dom | 26.2.0 / 19.2.18 / 19.2.4 |

`pnpm audit --prod` found no known production vulnerabilities. `pnpm peers check` found no peer-dependency issues. `pnpm outdated` reports only intentionally unselected ESLint 10 and TypeScript 7.

## 3. Font selection, provenance, licensing, and acceptance

The approved Newsreader + Manrope pairing is implemented with repository-local WOFF2 files and no font CDN.

| Family | Pinned source | License | Retained range | Final file | Bytes | SHA-256 |
|---|---|---|---|---|---:|---|
| Newsreader | Production Type commit `cfcb4f7af0e52c25e8df2a2431814c8e5fe2e155` | SIL OFL 1.1 | upright 400–500; optical size pinned at 72 | `app/fonts/newsreader-latin.woff2` | 17,692 | `05f13f97af05bdc27e639024871b28be9cabcaba5699388d28dfcd6b44cdc48c` |
| Manrope | Google Fonts `ofl/manrope` commit `ec626514f79f831f1ab848a82114a0ce7e2d6372` | SIL OFL 1.1 | upright 400–600 | `app/fonts/manrope-latin.woff2` | 10,764 | `6c219213d6204018e84267093e0cb1ee4ffb0bd995f382e3c4479ac3be75b9ff` |

Acquisition date was 22 August 2026. FontTools 4.60.2 and Brotli were used in a temporary environment to restrict axes and create text-exact subsets from the complete rendered Phase 3 corpus. The 28,456-byte aggregate is 82.6% below the 160 KiB ceiling. Both OFL copies are retained under `licenses/fonts/`.

The subset contains all 90 distinct rendered characters, including upper/lowercase English, numerals, `₱`, `m²`, curly quotation marks, en/em dashes, ellipsis, middot, and route arrows. Browser checks loaded both families and representative glyph strings. Layout tests cover all required widths; Lighthouse recorded CLS 0. Metric-adjusted Georgia/Times and Arial/Helvetica fallbacks keep content visible during font loading. Any future approved copy introducing a new character requires regeneration from the same pinned sources.

## 4. Routes built

The production build prerendered 22 static outputs. The major route set is:

- `/`
- `/stays`
- `/stays/grove-pavilion`
- `/stays/shore-pavilion`
- `/stays/pool-villa`
- `/stays/family-pool-villa`
- `/stays/dalisara-house`
- `/dining`
- `/wellness`
- `/experiences`
- `/destination`
- `/getting-here`
- `/about`
- `/accessibility`
- `/policies`
- `/contact`
- `/privacy`
- `/project-note`
- `/plan-your-stay`

A custom 404 and `robots.txt` are also built. All five accommodation detail routes use static parameters and canonical repository-local content.

## 5. Route intensity profiles

The definitive Phase 3 intensity table appears at the start of this report. Informational and trust routes use a deliberately quieter introduction scale; discovery routes retain stronger editorial scale and image sequencing; the transaction shell uses a stable paper surface and denser fact alignment.

## 6. Design system and tokens

The implementation encodes the complete approved semantic palette, including `shell #F5F1E8`, `limestone #E8E1D5`, `paper #FFFDF8`, `deep #17342D`, `muted #586760`, `border-strong #708078`, `divider-soft #C9C4B9`, `action #1E5648`, and the approved focus/status pairs. It also encodes the 4/8/16/24/32/48/64/96/128 spacing rhythm, reading/transaction/standard/wide/shell width roles, 0/4/8 radius rules, no-shadow default, visible two-colour focus treatment, and the 21:9, 3:2, 4:5, 1:1, and 4:3 media families.

## 7. Route-specific compositional decisions

The site does not apply one hero-and-card template to every route. Discovery routes use editorial splits, indexed sequences, changing horizontal datums, image-led chapters, and selective deep fields. Dense decision routes use definition lists, normal-sized policy text, direct limitations, stable rules, and restrained surfaces. Accommodation details use a high-impact name/image opening followed by structured essentials, narrative context, access facts, and seasonal rate bands. Trust routes reduce photography and display scale so disclosure and limitations remain primary.

## 8. Architecture, layout, and container behavior

`SiteShell` owns the skip link, masthead, desktop navigation, native mobile navigation, fictional-project footer, and current-route cues. Shared primitives provide only stable semantic needs: page introductions, eyebrows, text links, fact lists, truth notices, and provenance-aware media frames. Route CSS modules own composition so route families remain distinct. Container roles use the approved 680, 800, 1120, 1320, and 1440 widths. Layouts collapse through intrinsic grids and content pressure; Phase 4 still owns final breakpoint art direction rather than treating the present media queries as immutable.

## 9. Image approach and provenance

Ten generated images were created for defined layout and crop jobs. Each has a stable `DAL-P3-*` identifier, classification, method, rights note, acquisition date, ratio, subject position, job, status, and alternative text in `content/media.ts`. Full source-output paths, SHA-256 hashes, dimensions, and final generation prompts are preserved in `docs/ASSET_PROVENANCE.md`; route-level use is recorded in `docs/IMAGE_USAGE_MATRIX.md`.

All property imagery is either `fictional Dalisara representation` or `generic generated editorial atmosphere`. Nothing is presented as documentary proof of a real Dalisara parcel or a verified San Vicente property. Representative public disclosures appear adjacent to the principal fictional and contextual images. Priority images use WebP quality 75; non-priority validation imagery uses explicit low fetch priority and quality 60. Dimensions and aspect-ratio boxes are reserved, and below-fold media remains lazy.

## 10. Media generated or reused

- Generated and used: Dalisara horizon, Shore Pavilion interior, Shore Kitchen table, passing-rain coast, Pool Villa, Movement Pavilion, grove walk, first-light paddle, Long Beach context, and arrival threshold.
- Reused intentionally only in supporting or accommodation contexts: the Pool Villa asset also pressure-tests Family Pool Villa; every major discovery route now has a unique lead image.
- Not generated: logos, icons, maps, video, WebGL, decorative atmosphere, testimonials, awards, staff portraits, or false documentary destination media.
- Remaining limitation: this ten-image set validates composition but is not a final commissioned production library; repeated accommodation imagery remains visible by design and is deferred to final asset selection.

## 11. Homepage implementation summary

Home expresses Measured Horizon through a shade-to-horizon arrival, restrained concept disclosure, vertical human-scale counterpoint, five-stay index, food chapter, seasonal-rain field, journey guidance, and static planning handoff. The page uses high visual intensity without autoplay, overlay text on unstable photography, or animation-dependent content.

## 12. Stays and accommodation-detail summary

The Stays route combines location orientation, editorial accommodation sequences, comparison facts, occupancy/access notes, and seasonal pricing guidance. Every accommodation category has a dedicated static detail route with correct count, setting, capacity, area, bedding, view, pool/access traits, inclusions, policy links, and approved rate bands. Repeated “View stay” structures are factual links rather than interactive cards.

## 13. Dining, wellness, experiences, and destination summary

Dining gives distinct treatment to Shore Kitchen, Canopy Bar, and Garden Table without inventing venues. Wellness uses a quiet spatial sequence rather than the surrounding routes' editorial rhythm. Experiences use six condition-aware programme entries beneath an asymmetrical image-led opening. Destination separates verified San Vicente context, generated atmosphere, and fictional property canon through a place-led Long Beach, weather, and journey narrative; necessary boundary language is kept outside its primary editorial sequence.

## 14. Getting Here and About summary

Getting Here is a low-intensity, high-density planning route with a visible 22 August 2026 review date, Puerto Princesa baseline, qualified 2.5–4-hour road context, date-sensitive San Vicente flight status, and approved fictional transfer values. About leads with the name and pronunciation, then explains the 32-accommodation concept through arrival, spatial sequence, service logic, and material restraint without invented history or external proof.

## 15. Accessibility, policies, contact, privacy, and Project Note summary

Accessibility leads with specific features and equally prominent limitations. Policies use native disclosure controls and readable fact hierarchy rather than fine print. Contact explicitly states that no operating reservations team or message delivery exists. Privacy describes actual Phase 3 behavior: no guest fields, storage, analytics, CRM, payment, or operational submission. Project Note separates the fictional property and booking journey from the real design/engineering work.

## 16. Simulated transaction surfaces

`/plan-your-stay` presents a plausible, calm stay-planning summary with dates, guests, season, one accommodation in view, nightly rate, and a clear planning sequence. A visible Project Note and availability boundary state that it is a fictional portfolio simulation and creates no reservation or charge. It does not imitate controls or calculations that are not present.

## 17. Accessibility findings

All routes expose one `main#main-content`, one visible `h1`, semantic navigation, and a skip link. Keyboard focus is visible; WebKit uses Safari's Option-Tab behavior under the default macOS link-focus preference. Native mobile navigation opens without custom script. Text-spacing overrides retain reflow and content. Reduced-motion contexts expose zero active animations. Eight representative routes produced zero serious or critical axe violations in Chromium, Firefox, and WebKit. Automated results do not replace future manual assistive-technology and real-device review.

## 18. Responsive verification

All 19 major routes were tested at 360×800, 390×844, 768×1024, 1366×768, and 1440×900 in Chromium, Firefox, and WebKit. Each case checked status, landmarks, heading visibility, navigation mode, horizontal overflow, essential content, page errors, and console errors. No structural failure or unintended horizontal overflow remained. These checks validate Phase 3 pressure behavior; Phase 4 still owns final art-directed crops, exact breakpoint policy, touch-device refinement, and real-mobile spot checks.

## 19. No-JavaScript and core-content findings

Home, Stays, Shore Pavilion, Accessibility, and the static planning shell were opened with JavaScript disabled in all three engines. Each retained its heading, core content, home navigation, links, and project boundary. There is no animation gate, splash screen, or client-only content dependency.

## 20. Visual inspection findings

Ninety-five route/viewport captures—every major route at every required width—were assembled into five contact sheets and directly inspected. Ten additional full-page captures covered Home, Stays, Shore Pavilion, Accessibility, and Plan Your Stay at 390×844 and 1440×900. No clipping, horizontal crop failure, hidden required content, broken image ratio, illegible overlap, or accidental one-template sameness remained. Discovery, accommodation, editorial, trust, and transaction families are visibly distinct. Known visual limitation: the representative seven-image library necessarily repeats a small number of assets across the five accommodation categories.

- **Static Design Test: PASS.** All animation is absent; typography, hierarchy, spacing, color, proportions, sequence, and route differentiation sustain the premium hospitality experience without motion.
- **Photography Placeholder Test: PASS.** Home, Stays, Shore Pavilion, Dining, and Destination were rendered with neutral `DAL-P3-*` placeholder frames. Direct inspection confirmed that hierarchy, datums, proportions, reading order, and route identity remained deliberate without photographic detail.
- **Representative Photography Test: PASS.** The same compositions were inspected with seven realistic generated assets across horizontal, landscape, and portrait ratios. Subject placement, crop plausibility, protected text fields, narrow-screen feasibility, and provenance boundaries remained intact.
- **Originality Audit: PASS.** Measured Horizon is expressed through grove-to-coast sequence, low horizontal structure, controlled vertical counterpoints, changing editorial rhythms, explicit weather, and progressive precision. Generic card grids, repeated centred heroes, tropical shorthand, copied reference compositions, and SaaS transaction styling are absent.

## 21. Performance audit

The compressed cold-cache transfer trace used local Next production mode, Chromium at 1440×900, cache disabled, no throttling, and a 1.2-second post-load observation window.

| Route | Initial transfer | Automatic background | Client JS | CSS | Fonts | Images | Largest image | Requests / origins |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | 455,146 B | 0 B | 144,545 B | 6,960 B | 29,056 B | 266,916 B | 226,378 B | 14 / 1 |
| Stays | 572,573 B | 0 B | 144,545 B | 6,960 B | 29,056 B | 385,120 B | 203,230 B | 15 / 1 |
| Shore Pavilion | 378,496 B | 0 B | 144,545 B | 6,960 B | 29,056 B | 191,958 B | 191,958 B | 13 / 1 |
| Accessibility | 181,042 B | 0 B | 139,601 B | 6,960 B | 29,056 B | 0 B | 0 B | 12 / 1 |
| Plan Your Stay | 180,786 B | 0 B | 139,601 B | 6,960 B | 29,056 B | 0 B | 0 B | 12 / 1 |

All initial totals, client-JavaScript totals, individual image transfers, font totals, automatic-background transfer, and zero-third-party-script budgets pass. All requests are same-origin.

Lighthouse 13.4.1 ran five cold-cache mobile-profile performance audits per representative route against the production build. Medians and worst runs are retained below.

| Route | Score median / worst | LCP median / worst | CLS median / worst | TBT median / worst |
|---|---:|---:|---:|---:|
| Home | 98 / 98 | 2,464 / 2,466 ms | 0 / 0 | 2 / 2 ms |
| Stays | 97 / 97 | 2,536 / 2,539 ms | 0 / 0 | 2 / 2 ms |
| Shore Pavilion | 98 / 98 | 2,461 / 2,463 ms | 0 / 0 | 4 / 5 ms |
| Plan Your Stay | 99 / 99 | 2,158 / 2,165 ms | 0 / 0 | 3 / 6 ms |

CLS and TBT pass comfortably. Home, Shore Pavilion, and Plan Your Stay pass the 2.5-second LCP gate. Stays misses the strict gate by 36 ms median / 39 ms worst. Quality-55 image testing did not change that result, so quality 60 was retained and the narrow, stable variance is documented for Phase 4 responsive art direction rather than hidden or traded for unjustified visual degradation. No field data, host/CDN TTFB, INP, or production cache result exists because deployment and measurement vendors remain unauthorized.

## 22. Automated validations

- `pnpm typecheck`: passed.
- `pnpm lint`: passed.
- `pnpm build`: passed; 22 outputs prerendered static/SSG.
- `pnpm test:e2e`: passed with 49 tests and 2 expected screenshot-only skips; Chromium retains the visual artifacts while Firefox and WebKit run the structural, placeholder, accessibility, keyboard, no-JavaScript, font, link, public-language, unique-lead-image, and 404 checks.
- Internal-link crawl: every repository-local link returned 200.
- Custom unknown route: returned 404 with the intended semantic page.
- Indexing boundary: `noindex, follow` present; no hotel JSON-LD emitted.
- `pnpm audit --prod`: no known vulnerabilities.
- `pnpm peers check`: no peer-dependency issues.
- `git diff --check`: included in final handoff validation.

## 23. Documentation updated

- `docs/IMPLEMENTATION_PROGRESS.md` records the owner-review correction and Phase 3 re-review-pending state, exact packages, and accepted fonts.
- `docs/APPROVED_DECISIONS.md` records the durable exact font-artifact acceptance authorized by the owner.
- `docs/ASSET_PROVENANCE.md` records every generated image, output path, hash, dimension, classification, and prompt.
- This report records Phase 3 composition, validation, performance, limitations, and handoff.

## 24. Deferred work

- Phase 4: final responsive art direction, exact breakpoint/crop policy, touch refinement, and real-device spot checks.
- Phase 5: all booking state, URL/session behavior, availability Fixtures, pricing/domain logic, validation, forms, review, and simulated confirmation.
- Phase 6: motion and interaction polish.
- Phase 7: optional-atmosphere evaluation.
- Later gated work: final commissioned image library, treatment menu, exact experience prices, hosting/deployment/image-host behavior, CSP/security headers, analytics, vendors, operational integrations, publication, commit, push, or pull request.

## 25. Owner visual review correction pass

### Timeline and review state

1. The initial Phase 3 implementation reached engineering completion and produced the evidence retained in Sections 1–24.
2. Owner visual review reopened Phase 3 because several discovery routes were too compositionally similar, public copy exposed internal project vocabulary and defensive phrasing, image reuse weakened route identity, Destination and About felt insufficiently editorial, Plan Your Stay felt like an implementation specimen, the pronunciation occupied persistent navigation, and Stays exceeded the provisional mobile LCP gate.
3. The surgical correction pass changed only Phase 3 composition, copy, media assignment, test coverage, and evidence. It did not begin responsive art direction, functional architecture, motion, or optional atmosphere.
4. Correction status: `CORRECTION IMPLEMENTED - OWNER VISUAL RE-REVIEW PENDING`.

### Corrected composition and presentation

- Dining retains its food-led editorial sequence with more affirmative hospitality language.
- Wellness now uses a centered quiet opening, spatial sanctuary field, staggered restorative sequence, and deep closing chapter.
- Experiences now uses an asymmetrical image-led opening with first-light paddle imagery, staggered activity narratives, and a deep inclusions chapter.
- Destination now uses a deep place-led opening, inset Long Beach context image, and distinct editorial chapters for horizon, weather, and journey.
- About now uses an asymmetrical name/pronunciation opening with a vertical arrival-threshold image, a deep property sequence, a material chapter, and a service close.
- Plan Your Stay now reads as a realistic hospitality planning summary. Truthful Project Note and no-consequential-effect language remain only at the appropriate boundary.
- The Dalisara pronunciation is no longer repeated in persistent navigation and remains available on About.
- Palette pacing now alternates shell, limestone, paper, and deep fields according to route narrative rather than applying the same surface rhythm everywhere.

### Public-language, verbal-pattern, and image audits

- Public-language audit: `PASS` across Home, Stays, Dining, Wellness, Experiences, Destination, About, and Plan Your Stay. Internal delivery terms are absent from those hospitality surfaces except the intentional `Project Note` label and truthful booking/simulation boundary on Plan Your Stay.
- Necessary negative or limiting language remains where it protects guests or truth: booking/availability boundaries, access limitations, occupancy and rollaway limits, weather/safety conditions, dietary limits, and pricing inclusions. Decorative negative-definition headings were removed.
- The image-usage matrix records unique major discovery leads: Home `DAL-P3-001`, Stays `DAL-P3-007`, Dining `DAL-P3-003`, Wellness `DAL-P3-006`, Experiences `DAL-P3-008`, Destination `DAL-P3-009`, and About `DAL-P3-010`.
- New assets `DAL-P3-008` through `DAL-P3-010` were generated with the built-in image-generation tool for the explicit first-light paddle, Long Beach context, and arrival-threshold jobs. Their exact prompts, source paths, hashes, dimensions, classifications, and rights notes are preserved in `docs/ASSET_PROVENANCE.md`.

### Corrected verification evidence

- Owner-review artifacts: eight wide captures at 1440×900 and three narrow captures at 390×844 under `artifacts/phase3-owner-review/`.
- Cross-browser regression: 49 passed, 2 expected screenshot-only skips, across Chromium, Firefox, and WebKit.
- All 19 major routes passed structural checks at 360×800, 390×844, 768×1024, 1366×768, and 1440×900 with no unintended horizontal overflow, page errors, or console errors.
- Eight representative routes produced zero serious or critical automated axe findings; no-JavaScript, keyboard focus, reduced-motion, font, link, 404, public-language, unique-lead-image, and placeholder-composition checks passed.
- Final production transfer traces for Home, Stays, Dining, Wellness, Experiences, Destination, About, and Plan Your Stay recorded zero automatic-background bytes, zero CLS, zero blocking time, one same-origin request origin, and initial transfers below the approved ceiling.
- Five-run Lighthouse mobile medians/worst values: Home 2,465/2,471 ms; Stays 2,538/2,541 ms; Dining 2,462/2,464 ms; Wellness 2,308/2,310 ms; Experiences 2,311/2,312 ms; Destination 2,312/2,313 ms; About 2,459/2,460 ms; Plan Your Stay 2,160/2,161 ms. All recorded CLS values were 0 and all median/worst TBT values were 5 ms or lower.
- Stays final LCP element: `h1` text, with no LCP resource URL. Five runs were 2,170, 2,538, 2,538, 2,538, and 2,541 ms: median 2,538 ms, worst 2,541 ms, range 371 ms, population variance 21,757.60 ms². Required label: `TEMPORARY PHASE 3 PERFORMANCE EXCEPTION - OWNER ACCEPTANCE REQUIRED`.

## 26. Pre-approval handoff status

`IN PROGRESS - OWNER VISUAL RE-REVIEW PENDING`

At this historical handoff point, the corrected implementation was `READY FOR OWNER RE-REVIEW`. This was an evidence-backed re-review readiness statement, not final Phase 3 acceptance. The Stays performance exception still required owner acceptance, and Phase 4 and all later phases remained unauthorized and not started.

## Final Owner Approval

- Approval date: `22 August 2026`
- Phase 3 Static Composition: `OWNER APPROVED`
- Owner visual re-review: `PASSED`
- Current Phase 3 owner-review status: `COMPLETE - OWNER APPROVED`
- Final Phase 3 status: `COMPLETE`
- Phase 4: `NOT STARTED`

Phase 3 may now be treated as formally closed.

### Accepted Temporary Performance Exception

- Approved LCP target: `≤ 2.5 s`
- Five-run median: `2.538 s`
- Worst run: `2.541 s`
- LCP element: `h1`
- LCP resource: `text`
- Status: `TEMPORARY PHASE 3 PERFORMANCE EXCEPTION - OWNER ACCEPTED`

The approved `≤ 2.5 s` LCP target has not changed. This owner acceptance is not a performance-budget revision and does not establish a new allowable threshold. Future routes do not receive permission to exceed the approved target. No additional Phase 3 optimization is required solely to close Phase 3, but the exception remains eligible for later optimization and remeasurement.

The Stays exception must be remeasured:

1. after Phase 4 Responsive Art Direction if Phase 4 materially changes above-the-fold composition, typography or line breaking, media dimensions or loading behavior, responsive layout, the LCP candidate, or route-loading behavior; and
2. during Phase 8 comprehensive QA before release readiness is claimed.

If a later measurement meets the approved `≤ 2.5 s` target, close the temporary exception at that time. If it remains above target, retain transparent reporting and optimize according to the approved performance governance without weakening the target automatically.
