# Phase 4 Responsive Art Direction Report

**Status:** `COMPLETE - OWNER APPROVED`
**Implementation date:** 22 August 2026
**Scope:** Responsive art direction only; no Phase 5 functionality, Phase 6 motion, or Phase 7 atmosphere.

## 1. START GATE

`PASSED`.

- Phase 1 Product and Technical Foundation: `COMPLETE`.
- Phase 2 Visual Foundation: `COMPLETE` and owner approved.
- Phase 3 Static Composition: `COMPLETE - OWNER APPROVED`.
- Phase 4 began from `NOT STARTED` and was set to `IN PROGRESS` before implementation.
- Phases 5, 6, and 7 remain `NOT STARTED`.
- The temporary Phase 3 Stays performance exception was accepted; the approved LCP target remains `≤2.5 s`.

## 2. FILES MODIFIED

Responsive implementation:

- `app/globals.css`
- `app/home.module.css`
- `app/stays/stays.module.css`
- `app/stays/[slug]/detail.module.css`
- `app/editorial-pages.module.css`
- `app/wellness/wellness.module.css`
- `app/experiences/experiences.module.css`
- `app/destination/destination.module.css`
- `app/about/about.module.css`
- `app/plan-your-stay/plan.module.css`
- `app/policies/policies.module.css`
- `app/contact/contact.module.css`
- `app/not-found.module.css`
- `components/SiteShell.module.css`
- `components/Primitives.module.css`
- `components/MediaFrame.module.css`

Evidence and governance:

- `package.json`
- `scripts/capture-phase4.mjs`
- `scripts/measure-phase4.mjs`
- `tests/phase4.spec.ts`
- `docs/IMPLEMENTATION_PROGRESS.md`
- `docs/PHASE_4_RESPONSIVE_ART_DIRECTION_REPORT.md`
- `artifacts/phase4-owner-review/`

`docs/APPROVED_DECISIONS.md` was not modified.

## 3. BREAKPOINT SYSTEM

The system is content-led rather than device-name-led:

- `980px`: global navigation changes to the native compact menu; broad editorial structures begin stacking before labels or actions collide.
- `900px`: horizon media changes from panoramic `21:9` to `3:2`.
- `880px` and `820px`: route-specific two-column introductions and supporting editorial compositions become one column where their content requires it.
- `768px`/`760px`: existing image-delivery hints and route-specific detail layouts align with narrow presentation.
- `680px` and `640px`: mobile art direction, tighter section rhythm, mobile type floors, vertical facts/actions, and portrait crops apply.
- `560px`: footer and compact utility compositions become single column.
- `360px`: page gutter reduces from the fluid default to `16px`.

Primary evidence viewports were `360×800`, `390×844`, `768×1024`, `1366×768`, and `1440×900`.

## 4. RESPONSIVE TYPOGRAPHY

Newsreader and Manrope remain unchanged. Display sizes use bounded `clamp()` ranges with route-specific mobile floors; headings wrap intentionally at narrow widths without clipping, stranded fragments, or horizontal overflow. Body type, facts, labels, and controls retain readable size and line-height. No text was removed or replaced to make a viewport pass.

## 5. GRID / MARGINS / GUTTERS

A shared `--page-gutter` token now scales from `20px` through `64px`, with a deliberate `16px` minimum at `360px`. Page shells, route introductions, lists, facts, media, and section padding use this shared edge logic. Dense multi-column compositions stack at content-pressure breakpoints; child media receive `width: 100%` and `min-width: 0` to prevent WebKit intrinsic-grid collapse.

## 6. MOBILE NAVIGATION

The final mobile navigation uses native `<details>/<summary>` behavior, so the menu remains keyboard-operable and usable without JavaScript. The closed state has a `76×44px` minimum summary control and a visible `+`; the open state changes to a high-contrast `−`, exposes the full primary navigation and Plan a stay action, constrains width to the viewport gutter, and scrolls internally when viewport height is limited. Desktop navigation remains visible from `981px` upward; gradual pressure checks at `860`, `920`, `980`, and `1000px` found no collision.

## 7. HOME

The arrival composition becomes a deliberate single-column mobile introduction: category, statement, promise, actions, then a portrait-oriented coastal reveal. The accommodation index changes from a wide comparison row to a readable numbered sequence, and hospitality, seasonal, journey, and planning sections stack in narrative order. The Home grove image received the shared cross-browser media sizing safeguard after WebKit exposed a zero-width intrinsic-grid case.

## 8. STAYS

The route retains its wide editorial catalogue while shifting to one-column introductions and portrait `4:5` catalogue media on mobile. Each stay preserves name, positioning, capacity, size, seasonal price, inclusions, and detail link in a stable reading sequence. At tablet width the introduction stacks before its columns become compressed.

## 9. ACCOMMODATION DETAILS

All five detail routes were verified. Narrow layouts sequence title and summary before the lead image, then facts, rate/inclusion information, room and access details, and onward planning. The Shore Pavilion evidence set uses wide, tablet, and mobile crops; at `360px` its lead media is `4:5` with the approved focal treatment. No booking behavior was added.

## 10. DINING

Dining preserves its calm editorial identity while moving the lead narrative, venue information, service details, and disclosure content into a single mobile reading path. Wide image-led composition is retained at `1440px`; mobile content remains complete at `390px`.

## 11. WELLNESS

Wellness changes from an offset wide composition to a direct mobile sequence with readable service groupings, access notes, and practical constraints. The route does not imply unapproved treatments, credentials, availability, or booking behavior.

## 12. EXPERIENCES

The experiences lead image changes to a portrait mobile crop. Experience cards and their conditions become a vertical, scannable sequence; seasonality, weather dependence, price framing, and disclosure remain adjacent to the relevant content.

## 13. DESTINATION

Destination preserves the gradual place narrative on wide screens and uses a clearer mobile order: place introduction, art-directed coast image, journey context, conditions, and supporting guidance. The lead crop moves from panoramic wide treatment to `3:2` tablet and `4:5` mobile, with focal position tuned to preserve the coast and headland.

## 14. ABOUT / OUR PLACE

The route maintains its identity as the property-sequence narrative. Mobile order is introduction, arrival image, dark property sequence, material restraint, service position, and footer. An explicit responsive width was added to the intro figure so WebKit and narrow grid sizing cannot collapse it; the final `390px` capture confirms the image and sequence are present.

## 15. GETTING HERE / ACCESSIBILITY / POLICIES

These practical routes use the shared narrow introduction, readable single-column sections, full-width rules, and controls sized for touch. Route facts, fictional/project boundaries, natural-barrier disclosures, transport uncertainty, policy detail, and links remain visible rather than being condensed into inaccessible summaries.

## 16. PLAN YOUR STAY

The planning route changes from a wide comparison/step composition to a vertical mobile transaction narrative: context, stay shape, facts, selections, sequence, and clear simulation boundary. Fact grids and actions stack at narrow widths and preserve their labels. Phase 5 functionality remains absent: there is no availability lookup, guest-data submission, reservation, payment, or authoritative calculation.

## 17. RESPONSIVE IMAGERY

- Art direction: existing approved images receive breakpoint-specific aspect ratios and focal positions; no new imagery was introduced.
- Source changes: none.
- `sizes`: existing route-aware Next Image hints remain in place; representative transfer inspection confirmed mobile-sized responsive deliveries.
- Derivative assets: none created.
- Provenance updates: none required because source assets did not change.
- Mobile byte handling: below-fold images remain lazy in the product; the screenshot harness changes loading to eager only inside the isolated capture page so complete review sheets can be produced. Priority remains limited to justified lead imagery.
- Final local mobile initial image transfer: Home `127,596 B`; Stays `164,398 B`; Shore Pavilion `37,464 B`; Destination `29,772 B`; Plan Your Stay `0 B`.

## 18. MOBILE INDEPENDENCE TEST

`READY FOR OWNER RESPONSIVE RE-REVIEW`.

Home, Stays, Shore Pavilion, Dining, Wellness, Experiences, Destination, About, and Plan Your Stay were reviewed as independent mobile compositions, not scaled desktop pages. Each preserves route identity, complete content, deliberate ordering, readable type, usable controls, art-directed imagery, and its required disclosure behavior.

## 19. TABLET REVIEW

At `768×1024`, introductions stack before copy columns narrow excessively; panoramas move to `3:2`; catalogue, detail, destination, and plan compositions use intermediate spacing rather than mobile compression; global navigation uses the compact menu. Home, Stays, Shore Pavilion, Destination, and Plan Your Stay have retained tablet owner-review captures.

## 20. DESKTOP PRESERVATION

The owner-approved Phase 3 wide design remains intact at `1366×768` and `1440×900+`: route identities, typography families, color system, editorial asymmetry, visual hierarchy, content, and image sources are unchanged. Changes at wide widths are limited to fluid gutter consistency and the cross-browser media sizing safeguard. Candidate wide captures were inspected against the Phase 3 approved compositions; no redesign was introduced.

## 21. ZOOM / REFLOW

- 200% equivalent: representative routes tested at `720 CSS px`—Home, Stays, Shore Pavilion, Accessibility, and Plan Your Stay; no horizontal overflow or missing content.
- 400% equivalent: the same representative routes tested at `320 CSS px`; no horizontal overflow or missing content.
- Required `320 CSS px` reflow: `PASS`.
- WCAG text-spacing override: Home, Policies, and Plan Your Stay passed at `320px` with increased line, paragraph, letter, and word spacing.

These are CSS-viewport equivalence checks, not a claim that browser-native zoom UI was exercised on physical hardware.

## 22. ACCESSIBILITY

DOM order follows the visual reading order at narrow widths; CSS reordering was not used. Skip-link and keyboard focus remain visible. Navigation uses semantic native controls, supports Enter, exposes a clear state, and keeps its open panel within the viewport. Interactive targets meet the established `44px` treatment, with the mobile menu summary exceeding it horizontally. No fixed overlay obscures focused content. Automated Playwright and axe checks found no serious or critical violations on representative routes; all route-matrix, navigation, reduced-motion, no-JavaScript, focus, text-spacing, forced-colors, link, font, custom-404, and media-geometry checks passed.

## 23. SCREEN READER

`NOT AVAILABLE`.

Semantic landmarks, heading presence, accessible navigation naming, native disclosure behavior, DOM order, and automated axe rules were verified, but VoiceOver, NVDA, JAWS, or another actual screen reader was not operated. No screen-reader pass is claimed.

## 24. FORCED COLORS / HIGH CONTRAST

`TESTED`.

Playwright forced-colors emulation was run in the cross-browser suite. Landmarks and content remained present; the menu control could receive visible keyboard focus; current-navigation and action borders retained system-color treatment. Physical Windows High Contrast hardware was not available.

## 25. SOFTWARE KEYBOARD

`NOT AVAILABLE`.

Phase 4 adds no form inputs, and no real mobile software keyboard was available. Narrow viewport-height menu containment was verified, but that is not reported as a software-keyboard test.

## 26. CROSS-BROWSER

- Chromium: `PASS`.
- Firefox: `PASS`.
- WebKit: `PASS`.

The final Playwright run completed `85 passed, 2 skipped`; the two skips are intentionally Chromium-only screenshot-generation cases. All Phase 4 functional/reflow assertions ran in all three engines, including five-viewpoint route coverage and media geometry.

## 27. REAL DEVICE

`NOT AVAILABLE`.

No physical phone, tablet, desktop, or assistive-technology device was used. Results are from desktop browser engines with controlled viewport emulation and local production builds.

## 28. CANDIDATE VISUAL REGRESSION

- Routes: Home, Stays, Shore Pavilion, Dining, Wellness, Experiences, Destination, About, Getting Here, Accessibility, and Plan Your Stay, plus desktop/mobile navigation states.
- Viewports: `360×800`, `390×844`, `768×1024`, and `1440×900` as specified per route.
- Coverage: 31 current PNG references in `artifacts/phase4-owner-review/`.
- Comparison status: wide captures were reviewed for preservation of the owner-approved Phase 3 design; tablet/mobile captures were inspected for crop, order, type, spacing, controls, disclosures, overflow, and route identity. Unexpected blank-media capture artifacts were traced to the capture harness and corrected; a real About/WebKit media-collapse issue was fixed and regression-tested.

`CANDIDATE - PENDING OWNER RESPONSIVE APPROVAL`

THESE ARE CANDIDATE REFERENCES PENDING OWNER RESPONSIVE APPROVAL.

## 29. PERFORMANCE MEASUREMENT CONDITIONS

Two complementary local lab measurements were taken on 22 August 2026:

1. Lighthouse `13.4.1`, Next.js production build served locally, default mobile profile (`412×823`, DPR `1.75`, emulated mobile user agent), simulated `150 ms` RTT / `1,638.4 Kbps` throughput and `4×` CPU slowdown, storage reset/cold-cache policy. One run each for Home, Shore Pavilion, Destination, and Plan Your Stay; five runs for Stays.
2. Custom Chromium transfer/runtime observation, local production build, `390×844` mobile and `1440×900` wide, cache disabled, no network or CPU throttling, `1.2 s` observation window, one run per route/viewport.

These are synthetic local lab results, not field INP, field Core Web Vitals, or real-user monitoring.

## 30. PERFORMANCE RESULTS

Lighthouse mobile lab evidence:

| Route | Performance | LCP | FCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|
| Home | 98 | 2.461 s | 0.904 s | 0 | 2 ms |
| Stays (median of five) | 97 | 2.535 s | 0.904 s median | 0 | 2 ms median |
| Shore Pavilion | 98 | 2.461 s | 0.905 s | 0 | 4 ms |
| Destination | 98 | 2.313 s | 0.904 s | 0 | 5 ms |
| Plan Your Stay | 99 | 2.160 s | 0.904 s | 0 | 4 ms |

Final local unthrottled initial transfer totals at mobile / wide respectively: Home `317,497 / 548,709 B`; Stays `353,594 / 574,316 B`; Shore Pavilion `225,683 / 380,177 B`; Destination `217,503 / 315,433 B`; Plan Your Stay `182,397 / 182,397 B`. All recorded CLS and TBT values in this custom observation were `0`; those very short unthrottled values are diagnostic evidence only and are not compared to Lighthouse.

## 31. STAYS LCP

- Previous accepted Phase 3 result: median `2.538 s`; worst `2.541 s`.
- New Phase 4 result: median `2.5346448 s`; worst `2.53883775 s`; best `2.53382615 s`; five runs.
- LCP element: `<h1>` — “A place for the way you stay.”
- Build mode: Next.js production build on local `next start`.
- Route: `/stays`.
- Profile: Lighthouse `13.4.1` mobile, `412×823`, DPR `1.75`.
- CPU: simulated `4×` slowdown.
- Network: simulated `150 ms` RTT / `1,638.4 Kbps` throughput.
- Cache: storage reset/cold for each run.
- Date: 22 August 2026.
- Approved target: `≤2.5 s`.
- Result: improved by about `3 ms` at the median and `2 ms` at the worst run, but still about `35 ms` above target at the median.
- Exception status: `NOT RESOLVED`; the temporary owner-accepted Phase 3 exception remains and the target was not revised.

## 32. ROUTE COMPLETION MATRIX

| # | Route | Responsive implementation | Evidence |
|---:|---|---|---|
| 1 | Home `/` | Complete, pending owner approval | Five-width tri-browser automation; wide/tablet/mobile captures |
| 2 | Stays `/stays` | Complete, pending owner approval | Five-width tri-browser automation; 4 captures; 5-run LCP |
| 3 | Grove Pavilion | Complete, pending owner approval | Five-width tri-browser route/media checks |
| 4 | Shore Pavilion | Complete, pending owner approval | Five-width tri-browser automation; wide/tablet/mobile captures |
| 5 | Pool Villa | Complete, pending owner approval | Five-width tri-browser route/media checks |
| 6 | Family Pool Villa | Complete, pending owner approval | Five-width tri-browser route/media checks |
| 7 | Dalisara House | Complete, pending owner approval | Five-width tri-browser route/media checks |
| 8 | Dining `/dining` | Complete, pending owner approval | Five-width tri-browser automation; wide/mobile captures |
| 9 | Wellness `/wellness` | Complete, pending owner approval | Five-width tri-browser automation; wide/mobile captures |
| 10 | Experiences `/experiences` | Complete, pending owner approval | Five-width tri-browser automation; wide/mobile captures |
| 11 | Destination `/destination` | Complete, pending owner approval | Five-width tri-browser automation; wide/tablet/mobile captures |
| 12 | Getting Here | Complete, pending owner approval | Five-width tri-browser automation; mobile capture |
| 13 | About / Our Place | Complete, pending owner approval | Five-width tri-browser automation; wide/mobile captures |
| 14 | Accessibility | Complete, pending owner approval | Five-width tri-browser automation; mobile capture; axe |
| 15 | Policies | Complete, pending owner approval | Five-width tri-browser automation; mobile visual check |
| 16 | Contact | Complete, pending owner approval | Five-width tri-browser automation; mobile visual check |
| 17 | Privacy | Complete, pending owner approval | Five-width tri-browser automation; mobile visual check |
| 18 | Project Note | Complete, pending owner approval | Five-width tri-browser automation; mobile visual check |
| 19 | Plan Your Stay | Complete, pending owner approval | Five-width tri-browser automation; 4 captures |
| 20 | Custom 404 | Complete, pending owner approval | Five-width tri-browser automation; mobile visual check |

## 33. IMPLEMENTED DECISIONS PENDING OWNER APPROVAL

Pending owner responsive approval:

- the content-led breakpoint system;
- compact navigation at `≤980px` and its visual open/closed treatment;
- shared fluid page gutters and `360px` minimum gutter;
- mobile type scale and line-breaking treatment;
- tablet stacking thresholds;
- mobile sequencing for all major route families;
- `3:2` tablet and `4:5` mobile horizon/image crops and focal positions;
- the vertical mobile Stays catalogue and Plan Your Stay composition;
- the candidate Phase 4 screenshot set.

None of these decisions was written to `docs/APPROVED_DECISIONS.md`.

## 34. KNOWN LIMITATIONS

- Owner responsive approval is still pending.
- Stays median Lighthouse LCP remains `2.535 s`, about `35 ms` above the unchanged `≤2.5 s` target.
- Screen-reader, physical Windows High Contrast, software-keyboard, and real-device tests were not available.
- Lighthouse and transfer measurements are local synthetic lab evidence, not field data.
- The repository has no commits or remotes and all project content is untracked, so `git diff --check` cannot inspect a tracked baseline; lint and targeted whitespace scanning supplement it.
- Final production imagery, hosting, integrations, Phase 5 behavior, Phase 6 motion, Phase 7 atmosphere, and Phase 8 comprehensive QA remain outside this phase.

## 35. OWNER REVIEW SCREENSHOTS

Candidate package: `artifacts/phase4-owner-review/`.

- Home: `1440×900`, `768×1024`, `390×844`, `360×800`.
- Stays: `1440×900`, `768×1024`, `390×844`, `360×800`.
- Shore Pavilion: `1440×900`, `768×1024`, `390×844`.
- Dining, Wellness, Experiences, About: `1440×900` and `390×844` each.
- Destination: `1440×900`, `768×1024`, `390×844`.
- Getting Here and Accessibility: `390×844`.
- Plan Your Stay: `1440×900`, `768×1024`, `390×844`, `360×800`.
- Navigation: wide, mobile closed, and mobile open.

Total: `31` PNG screenshots. Performance JSON evidence is under `artifacts/phase4-owner-review/performance/`.

## 36. BUILD / TEST RESULTS

- `pnpm typecheck`: `PASS`.
- `pnpm lint`: `PASS`.
- `pnpm build`: `PASS`; 22 static/SSG outputs generated.
- `pnpm test:e2e`: `PASS`; `85 passed, 2 skipped` across Chromium, Firefox, and WebKit. Skips are the intentionally Chromium-only screenshot cases.
- `pnpm audit --prod`: `PASS`; no known vulnerabilities.
- `pnpm peers check`: `PASS`; no peer dependency issues.
- `git diff --check`: `PASS`, with the untracked-repository limitation stated above.
- Targeted trailing-whitespace scan: no new Phase 4 implementation/report errors; existing Markdown hard-break spaces remain in earlier approved documents.
- Candidate screenshot capture: `PASS`; 31 expected PNGs regenerated from the final production build.
- Performance capture: `PASS`; final transfer/runtime JSON plus nine Lighthouse JSON reports generated.
- Browser review: all 20 routes, required navigation states, and retained owner-review screenshots inspected; no unresolved overflow, crop, collision, missing-content, or route-identity defect found.

## 37. UPDATED PHASE STATUS

`PHASE 4 RESPONSIVE ART DIRECTION: IN PROGRESS - OWNER RESPONSIVE RE-REVIEW PENDING`

Phases 5, 6, and 7 remain `NOT STARTED`.

## 38. GIT STATUS

- Branch: `main`.
- Commits: none.
- Remotes: none.
- Working tree: all project paths remain untracked, consistent with the existing repository state.
- No commit, push, pull request, deployment, publication, tracking, vendor enablement, DNS change, or irreversible operation was performed.

## 39. NEXT ACTION

`OWNER RESPONSIVE RE-REVIEW OF PHASE 4 SCREENSHOTS`

## Final Owner Responsive Approval and Verification

**Approval date:** 22 August 2026
**Final Phase 4 status:** `COMPLETE - OWNER APPROVED`

The owner approved the Phase 4 mobile and tablet responsive art direction on 22 August 2026. The historical implementation and pre-approval handoff in Sections 1–39 is retained as an audit trail; this final section records the completed approval gate and supersedes the earlier pending-status statements.

- Mobile responsive art direction: `PASSED - OWNER APPROVED`.
- Tablet responsive art direction: `PASSED - OWNER APPROVED`.
- Desktop preservation: `PHASE 3 DESKTOP OWNER APPROVAL CARRIED FORWARD - NO MATERIAL PHASE 4 WIDE CHANGE`.
- Actual browser zoom at `200%`: `PASS` in Google Chrome. Chrome's native application zoom was reset with `Command+0` and increased with `Command++` until the browser toolbar displayed `Zoom: 200%`. At an outer browser size of `1280×625`, the page viewport measured `640×312` CSS pixels. Home, Stays, Shore Pavilion, Accessibility, and Plan Your Stay retained all text, semantic facts, navigation, visible focus, actions, and Project Note content without horizontal overflow or clipped text. The compact menu opened by keyboard, and its links and Plan a stay action remained keyboard reachable and visibly focused.
- Actual browser zoom at `400%`: `PASS` in Google Chrome. The same native reset-and-increase method was used until the browser toolbar displayed `Zoom: 400%`. At an outer browser size of `1280×625`, the page viewport measured `320×156` CSS pixels. Home, Stays, Accessibility, and Plan Your Stay retained their full main content, semantic facts, navigation, actions, and applicable Project Note content without horizontal overflow or clipped text.
- `320` CSS-pixel reflow cross-check: `PASS`. The focused Chromium Playwright check covered Home, Stays, Shore Pavilion, Accessibility, and Plan Your Stay at `320` CSS pixels and found no horizontal overflow or missing main content.
- WCAG text-spacing override cross-check: `PASS`. The focused Chromium Playwright check applied `0.12em` letter spacing, `0.16em` word spacing, `2` line height, and `2em` paragraph spacing at `320` CSS pixels to Home, Policies, and Plan Your Stay without loss of content or reflow failure.
- Desktop comparison evidence: the owner-approved Phase 3 wide captures were compared directly with the Phase 4 `1440×900` captures for Home, Stays, Dining, Destination, About, and Plan Your Stay. Hierarchy, composition, route order, navigation, imagery treatment, and tonal pacing remain materially unchanged. The Stays Phase 4 capture completed image loading that was incomplete in the historical Phase 3 capture; this is evidence-state variance, not a desktop redesign.
- Accessibility defects found during final zoom/reflow verification: `NONE`.
- Application-code changes required for final closeout: `NONE`.
- Material post-review visual changes: `NONE`.

All `31` files in `artifacts/phase4-owner-review/` remain candidate owner-review and supporting QA evidence. No exact screenshot file is promoted to a permanent visual-regression baseline or separately approved as an immutable visual reference by this closeout.

The approved Stays LCP target remains `≤2.5 s`. The Phase 4 five-run median was `2.5346448 s`, the worst result was `2.53883775 s`, and the LCP element was the `<h1>`. Status remains `TEMPORARY PERFORMANCE EXCEPTION - OWNER ACCEPTED / UNRESOLVED`; remeasurement remains required during Phase 8 comprehensive QA.

Phase 4 is complete. Phases 5, 6, and 7 remain `NOT STARTED`. The next authorization point is `PHASE 5 — FUNCTIONAL ARCHITECTURE`; Phase 5 was not started by this closeout.
