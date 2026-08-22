# Dalisara Phase 2 Visual Foundation Proposal

**Status:** `APPROVED — PHASE 2 VISUAL FOUNDATION`
**Prepared:** 22 August 2026
**Approval date:** 22 August 2026
**Phase:** 2 — Visual Foundation
**Authority:** Subordinate to `docs/RESORT_PROJECT_CONSTITUTION.md` and all owner-approved Phase 1 canon.

## 1. Purpose and boundary

This document records the owner-approved visual foundation for Dalisara. It translates the approved identity, product truth, content architecture, technical foundation, accessibility obligations, and performance budgets into the coherent visual system that governs later composition.

This is not a page-design document. It does not define final route layouts, breakpoints, components, animation choreography, production assets, or implementation details. Owner approval closes Phase 2 but does not begin Phase 3 or authorize implementation. The seven material approval groups and their recorded decisions appear in Section 26.

### Completed in this phase

- Typography and asset-source research
- One approved visual concept
- An approved semantic palette with contrast calculations
- Conceptual design-token roles
- Photography and illustration direction
- Grid, spacing, composition, responsive, control, map, motion, accessibility, and performance guardrails
- Canonical-content stress testing
- Originality, obtainability, and degraded-condition assessments

### Explicitly not completed

- No application or design file was initialized.
- No package, font, image, or production asset was installed or downloaded.
- No route, component, CSS, test, breakpoint, design comp, final layout, or animation was created.
- No third-party service, image vendor, font host, tracking, data collection, production integration, deployment, or publication was authorized.

## 2. Foundation inputs and governing constraints

The visual foundation is based on the following approved sources, in descending authority:

1. `docs/RESORT_PROJECT_CONSTITUTION.md`
2. `docs/APPROVED_DECISIONS.md`
3. `docs/PHASE_1_FOUNDATION_BRIEF.md`
4. `docs/DALISARA_FOUNDATION_BRIEF.md`
5. `docs/DALISARA_IDENTITY_RESEARCH.md`
6. `docs/PHASE_1_TECHNICAL_FOUNDATION_PROPOSAL.md`

The approved visual foundation preserves these non-negotiable conditions:

- Dalisara is a fictional, premium, small-scale San Vicente, Palawan resort, and fictional property imagery must not be presented as documentary fact.
- The approved identity is **The Slower Measure**, with the brand line **“The coast, at a slower measure.”**
- The property is a 32-accommodation, grove-to-shore resort whose arrival sequence moves from shade to horizon.
- Hospitality must feel composed, warm, specific, and honest rather than generic, hyperbolic, or theatrically luxurious.
- Discovery and transaction are different modes of the same product; neither may undermine the other.
- Correctness, usability, accessibility, responsive quality, clarity, performance, reliability, and maintainability outrank visual effects.
- Essential content must survive animation-off and image-degraded conditions, and booking utility must remain explicit.
- Phase 2 must not pre-empt Phase 3 composition or Phase 4 responsive art direction.
- Initial-transfer targets remain 1.5 MiB for discovery routes, 1.0 MiB for booking routes, 150/220 KiB client JavaScript, 350/250 KiB LCP imagery, 160 KiB total fonts, and zero third-party script.

## 3. Approved visual concept: Measured Horizon

### Concept statement

**Measured Horizon: Shade, Interval, Reveal** is the approved internal visual concept.

The system takes its character from the resort's approved physical and emotional sequence: sheltered grove, considered interval, and open coast. It uses a low visual center of gravity, long horizontal fields, deep shaded greens, warm mineral surfaces, deliberate pauses, and occasional vertical editorial counterpoints. Information becomes more explicit as the visitor moves from discovery toward planning and booking.

“Measured Horizon” is an internal design concept, not a public slogan and not an addition to brand canon.

### Emotional tone

- Quietly confident, not aloof
- Tactile and coastal, not decorative or themed
- Warm, not sepia or beige-only
- Spacious, not empty
- Precise, not clinical
- Weather-aware, not dependent on permanent sunshine
- Premium through editing, proportion, materiality, and care—not gold, gloss, spectacle, or scarcity theater

### Formal behavior

- **Shade:** Deep green is used as a structural field, not a fashionable accent.
- **Interval:** Space carries hierarchy; sections do not require a box, card, or decorative divider to exist.
- **Reveal:** Image and information sequences move from close material detail to spatial orientation and horizon.
- **Datum:** Horizontal alignment acts as a quiet recurring signature, especially for image edges, metadata, rules, and key facts.
- **Counterpoint:** Restrained portrait images, narrow text measures, or vertical label runs may interrupt the horizon rhythm when content benefits.
- **Progressive precision:** Discovery may breathe; planning and booking become increasingly aligned, bordered, and data-forward.

### Concept anatomy

| Required dimension | Approved expression |
|---|---|
| Visual thesis | A measured passage from sheltered detail to open horizon, and from editorial discovery to hospitality precision |
| Spatial character | Low visual center of gravity, long datums, generous intervals, controlled asymmetry, and occasional vertical counterpoint |
| Material character | Shaded vegetation, shell, limestone, wet stone, weathered timber, subdued water, and warm late light—translated through flat color, photography, rules, and surface contrast rather than simulated texture |
| Image/type relationship | Images establish place, scale, weather, and material; typography supplies identity, truth, orientation, and decision detail. Neither is ornamental backing for the other. |
| Hierarchy character | Calm and editorial at entry; increasingly aligned, explicit, and sans-dominant as facts and transaction take precedence |
| Discovery/transaction support | One palette, type pairing, spacing rhythm, and datum; two intentional densities and levels of image prominence |
| Desktop principle to preserve | Horizontal reveal and controlled counterpoint must remain subordinate to readable content measures and honest facts |
| Mobile principle to preserve | Preserve sequence, pause, contrast, and progressive precision through independent ordering and crops—not by imitating desktop width |

### Why it is recognizably Dalisara

The concept is derived from approved Dalisara facts rather than borrowed resort tropes: grove-to-shore movement, shade-to-horizon arrival, long coastal outlook, seasonal honesty, material restraint, clear hospitality, and an explicitly usable booking path. Rain, travel time, access realities, occupancy, rates, and policies belong in the same visual world as the coast.

## 4. Originality and anti-cliché position

### Tropes the system rejects

- Turquoise as the default brand color
- Sand, cream, and gold as the entire luxury vocabulary
- Palm, shell, wave, sun, or compass motifs used as identity shortcuts
- Full-screen autoplay video as an assumed premium signal
- Script typography, ultra-thin display faces, or exaggerated letterspacing
- Centered headline-plus-button formulas repeated on every route
- Endless sunset, drone, bed, and pool imagery with no practical context
- Generic copy fragments such as “paradise,” “escape,” “unforgettable,” or “barefoot luxury”
- White-card grids as a universal content solution
- Excessive rounded containers, pills, glass effects, gradients, parallax, or cursor effects
- Hiding travel, access, weather, price, capacity, or policy facts to preserve atmosphere

### Originality test

The foundation should still be identifiable as Dalisara if the logo, resort name, and all beach images are temporarily removed. It should remain distinctive through:

- the deep-green and warm-mineral relationship;
- the shade–interval–reveal sequence;
- the pairing of editorial serif expression with exact sans-serif utility;
- the long horizontal datum and controlled vertical counterpoint;
- the coexistence of wet-weather, material, journey, access, and coast imagery;
- direct, readable hospitality information.

If later composition can be described only as “minimal tropical luxury,” it has failed this foundation.

## 5. Typography research and source findings

### Research criteria

Candidates were assessed for:

- readable screen behavior across editorial and transactional content;
- sufficient weights and genuine styles without decorative excess;
- Philippine peso, numerals, punctuation, and Latin-language support;
- lawful commercial obtainability and self-hosting;
- a plausible route to the approved 160 KiB initial font budget;
- distinction without overwhelming the property narrative;
- resilience in long policies, travel guidance, accessibility content, and form controls.

### Shortlist

| Candidate | Proposed role | Current source/license status | Key styles and likely payload behavior | Obtainability / disposition |
|---|---|---|---|---|
| Newsreader | Display/editorial | Official Production Type repository; SIL OFL 1.1; open source and commercial use permitted under that license | Variable family with optical sizes and seven weights; upright and genuine italic files exist. A restricted upright subset is plausible, but exact WOFF2 cost is unmeasured. | Realistically obtainable; **preferred display family** |
| Manrope | Body/UI/data | **Preferred production source:** Google Fonts/OFL build under SIL OFL. Current creator V5 remains a researched alternative under a creator-specific license that permits personal/commercial use and embedding but restricts modification and derivative font files. | Broad weight range; the chosen Google Fonts/OFL artifact must be checked for required glyphs and figures. Manrope V5 must not be modified or subsetted unless its exact license permits the operation or additional permission is obtained. | Realistically obtainable; **preferred body/UI family through the Google Fonts/OFL provenance route** |
| Source Sans 3 | Body/UI fallback | Official Adobe repository; SIL OFL 1.1; open source and commercial use permitted under that license | Broad weights/styles and mature screen use; a restricted upright subset is plausible but unmeasured. | Realistically obtainable; **fallback body/UI family** |
| Source Serif 4 | Display fallback considered | Official Adobe repository; SIL OFL 1.1; open source and commercial use permitted under that license | Broad optical and language capability; additional family files would threaten restraint if added rather than substituted. | Obtainable, but not selected unless Newsreader fails implementation testing |
| Fraunces | Display candidate considered | Official UnderCase Type repository; SIL OFL 1.1; open source | Expressive variable axes and conspicuous character | Obtainable but rejected because its softness competes with Dalisara's material restraint |

### Source and license interpretation

- Newsreader's official Production Type source states that it was designed for continuous on-screen reading and released under the SIL Open Font License 1.1. The family includes optical-size behavior suitable for editorial hierarchy.
- The preferred production provenance for Manrope is the **Google Fonts/OFL build**, because its SIL Open Font License permits the modification/subsetting workflow contemplated by the approved font budget. The current creator release, Manrope V5, remains a researched alternative under a creator-specific license that permits personal/commercial use and embedding but restricts modification and derivative font files. Manrope V5 must not be subsetted or modified unless its license permits the exact operation or additional permission is obtained. The two sources must never be mixed.
- Source Sans 3 is maintained in Adobe's official repository under the SIL Open Font License 1.1 and is the approved conditional fallback if the pinned Manrope implementation fails an objective provenance, rendering, glyph, accessibility, or budget gate.
- No runtime request to Google Fonts or another font CDN is approved. Approved font files will be self-hosted later after passing the implementation acceptance gates.

## 6. Preferred typography system

### Preferred pairing

**Newsreader + Manrope**

- **Newsreader**: brand expression, principal headings, editorial introductions, selective quotations, and selected high-level numerals when their context is not transactional.
- **Manrope**: body copy, navigation, controls, labels, forms, booking details, rates, policies, accessibility information, journey details, status text, tables, and comparison data.

This pairing gives Dalisara a warm reading voice and an exact operating voice. It also prevents the display face from compromising utility.

### Weight and style policy

- Newsreader: upright 400 and 500 are the preferred starting range.
- Manrope: 400, 500, and 600 are the preferred starting range.
- Thin and extra-light weights are prohibited for essential text.
- Bold beyond 600 should be introduced only if actual browser testing shows it is required for hierarchy or accessibility.
- Synthetic bold and synthetic italic are prohibited.
- Genuine Newsreader italic is optional, sparse, and not part of the initial payload unless canonical content establishes a clear need and the measured font budget permits it.

### Capitalization and tracking

- Use natural sentence case or title case for headings, navigation, buttons, and controls.
- Uppercase is reserved for short metadata or status labels, never paragraphs or primary navigation.
- If uppercase is used, tracking should be moderate and its legibility verified; exaggerated “luxury” tracking is prohibited.
- Brand and accommodation names retain their approved spelling and capitalization.

### Approved type-role ranges

These are conceptual scale ranges for validation, not final CSS values or responsive rules.

| Role | Family | Proposed range | Intended use |
|---|---|---:|---|
| Display / arrival | Newsreader 400–500 | 44–104 px equivalent | Rare, short brand or route-level statements; final size depends on composition |
| Section display | Newsreader 400–500 | 36–72 px | Major editorial transitions |
| Heading 2 | Newsreader 500 | 30–52 px | Content-section headings |
| Heading 3 | Newsreader 500 or Manrope 600 | 24–34 px | Editorial subheads or utility group headings |
| Editorial lead | Newsreader 400 | 20–28 px, relaxed leading | Short introductory prose only |
| Body large | Manrope 400 | 18–20 px, 1.5–1.65 line height | Key explanatory copy |
| Body | Manrope 400 | 17–18 px, 1.55–1.7 line height | Default long-form and product copy |
| Small | Manrope 400–500 | 14–15 px, 1.5–1.65 line height | Secondary metadata; never a substitute for body copy |
| Label | Manrope 600 | 13–14 px, 1.35–1.5 line height | Short field, status, or amenity labels |
| Control | Manrope 600 | 16 px minimum, 1.5 line height | Buttons, inputs, selectors |
| Price/data | Manrope 500–600 | 18–32 px | Rates, dates, totals, occupancy, and comparisons |

### Reading and numeric rules

- Long-form text should usually remain within a 62–72 character measure.
- Policy, accessibility, and transport copy use the body family at full text contrast; they are not “fine print.”
- Use lining numerals for price and booking data. Use tabular numerals where values align or change, once the chosen Manrope file is verified to contain them.
- Use the actual peso sign `₱`, not `PHP` by default and not a substituted glyph.
- Avoid orphaned units: `64 m²`, `3:00 PM`, and `₱32,000` should remain semantically intact where practical.
- Interface text must remain legible at zoom and under text-spacing overrides.

### Meaningful fallback

**Newsreader + Source Sans 3** is the single fallback system.

It should replace the preferred pairing only if one of these gates fails:

1. a legally clear, pinned Manrope source cannot be documented;
2. the selected files do not render the approved character set reliably;
3. measured WOFF2 files cannot meet the total 160 KiB initial budget after responsible subsetting;
4. browser testing exposes unacceptable small-size rendering in the pinned Google Fonts/OFL build that cannot be solved within the approved source, budget, and accessibility constraints.

The fallback is not an alternate aesthetic for owner taste; it is the pre-approved risk response when an objective implementation acceptance gate fails and the evidence is recorded.

## 7. Typography approval and implementation acceptance gates

The **Newsreader + Manrope** visual typography direction is approved in Phase 2. Exact production files remain subject to the implementation acceptance and verification gates below before the system becomes production-dependent.

### Approved later acquisition rule

- Source Newsreader from the official Production Type repository under SIL OFL 1.1.
- Use the Google Fonts/OFL Manrope build as the preferred future subsettable production source.
- Pin the exact Manrope production artifact by repository/source, exact commit or release where available, exact font files, OFL license copy, acquisition date, and resulting WOFF2 files.
- Keep Manrope V5 only as a researched alternative. Do not mix it with the Google Fonts build, and do not subset or modify it unless the exact operation is permitted by its license or additional permission is obtained.
- Self-host only approved WOFF2 files produced through the permitted workflow for the pinned source.
- Begin with upright Latin files for the minimum approved weights.
- Add italic or expanded subsets only when canonical content justifies them.

### Implementation acceptance / verification gates

- Exact WOFF2 transfer totals at or below 160 KiB
- Required glyphs, including the peso sign, `m²`, curly punctuation, en/em dashes, accented names, and numerals
- Tabular figures where transactional alignment requires them
- Visual checks in supported browsers and operating systems
- Text-spacing, zoom/reflow, and form-control rendering checks
- Long canonical paragraphs and policy text tested at actual measures
- No invisible text dependency on late font loading
- Acceptable fallback-font metrics and layout stability

These gates do not leave the typography direction unapproved. They prevent production dependence on files that fail the approved budget, glyph, rendering, accessibility, or layout-stability criteria. If the preferred Manrope implementation fails an objective gate, record the evidence and use the approved Newsreader + Source Sans 3 fallback according to Section 6.

No font files were obtained in Phase 2, so exact file weight and final rendering remain unmeasured.

## 8. Approved palette

The palette is coastal through vegetation, mineral surfaces, weather, and depth—not literal water blue. It uses a warm, low-glare reading ground and a deep green structure. Status colors are semantically distinct and must always be paired with text and/or iconography.

| Token name | Hex | Semantic role | Usage rule |
|---|---:|---|---|
| `shell` | `#F5F1E8` | Primary warm page ground | Default discovery and reading surface |
| `limestone` | `#E8E1D5` | Secondary material ground | Section distinction and quiet grouping |
| `paper` | `#FFFDF8` | High-clarity elevated ground | Forms, overlays, utility and dense reading |
| `deep` | `#17342D` | Primary ink / inverse field | Headings, body text, deep structural surfaces |
| `secondary` | `#405A52` | Secondary ink | Supporting copy where full `deep` is unnecessary |
| `muted` | `#586760` | Tertiary ink | Secondary/tertiary metadata on approved light surfaces; never weakened through opacity or used for essential content |
| `border-strong` | `#708078` | Controls and essential boundaries | Input, focus-adjacent, required non-text, and meaningful state edges across approved light surfaces |
| `divider-soft` | `#C9C4B9` | Decorative separation | Never the sole boundary for a control or required state |
| `action` | `#1E5648` | Primary action field | Main buttons and decisive interaction states |
| `action-hover` | `#16463C` | Action hover/pressed depth | Pointer state only; state also remains identifiable without color alone |
| `link` | `#245E50` | Inline link ink | Use with underline or another non-color cue |
| `focus-ink` | `#9F3F1E` | Outer focus indicator | Two-color focus treatment against variable backgrounds |
| `focus-halo` | `#FFFDF8` | Inner focus separation | Keeps focus visible on `deep` and image-adjacent fields |
| `selected-bg` | `#D7E5DE` | Selected/active background | Must retain text/icon state cue |
| `selected-ink` | `#2E6758` | Selected ink/border | Active filters, dates, options, or navigation |
| `error` | `#9A342E` | Error ink/border | Always paired with explicit text and relevant field association |
| `error-bg` | `#F6E3DF` | Error surface | Quiet, readable error region |
| `warning` | `#79510B` | Warning ink/border | Caution and weather/condition status, not promotional emphasis |
| `warning-bg` | `#F3E6C8` | Warning surface | Paired with label/icon/text |
| `success` | `#2F654F` | Success ink/border | Confirmations and completed states |
| `success-bg` | `#DBEADF` | Success surface | Paired with confirmation text |
| `info` | `#315D68` | Informational ink/border | Neutral planning information |
| `info-bg` | `#DBE9EC` | Informational surface | Paired with explicit informational text |

The palette does not propose a proprietary brand color registration or printed-material specification. Screen validation precedes later physical applications.

`secondary-action` is a semantic composition, not another color: `deep` or `action` label, `border-strong` outline, and `shell` or `paper` ground. Form labels use `deep`; supporting help text may use `secondary`. This keeps secondary controls and labels inside already validated relationships.

## 9. Contrast validation

Ratios were calculated with the WCAG relative-luminance formula against the exact approved sRGB hex values above. This is numerical validation, not a substitute for browser, forced-colors, image-background, or state testing.

| Foreground / background | Ratio | AA assessment | Approved conceptual use |
|---|---:|---|---|
| `deep` / `shell` | 11.90:1 | Pass normal and large text | Primary text |
| `secondary` / `shell` | 6.65:1 | Pass normal and large text | Supporting text |
| `muted` / `shell` | 5.29:1 | Pass normal and large text | Secondary/tertiary metadata |
| `deep` / `limestone` | 10.32:1 | Pass normal and large text | Primary text |
| `secondary` / `limestone` | 5.77:1 | Pass normal and large text | Supporting text |
| `muted` / `limestone` | 4.59:1 | Pass normal and large text | Secondary/tertiary metadata |
| `deep` / `paper` | 13.20:1 | Pass normal and large text | Primary text |
| `muted` / `paper` | 5.86:1 | Pass normal and large text | Secondary/tertiary metadata |
| `paper` / `action` | 8.33:1 | Pass normal and large text | Primary action label |
| `paper` / `action-hover` | 10.46:1 | Pass normal and large text | Hover/pressed action label |
| `link` / `shell` | 6.67:1 | Pass normal and large text | Underlined inline links |
| `action` / `shell` | 7.51:1 | Pass normal and large text | Action-colored text where justified |
| `border-strong` / `shell` | 3.69:1 | Pass 3:1 non-text threshold | Essential control/state boundary |
| `border-strong` / `limestone` | 3.20:1 | Pass 3:1 non-text threshold | Essential control/state boundary |
| `border-strong` / `paper` | 4.09:1 | Pass 3:1 non-text threshold | Essential control/state boundary |
| `focus-ink` / `shell` | 5.81:1 | Pass 3:1 indicator contrast | Outer focus indicator |
| `focus-ink` / `limestone` | 5.04:1 | Pass 3:1 indicator contrast | Outer focus indicator |
| `focus-ink` / `paper` | 6.45:1 | Pass 3:1 indicator contrast | Outer focus indicator |
| `focus-ink` / `deep` | 2.05:1 | **Does not meet 3:1** | May be a secondary accent only; never the sole adjacent indicator on `deep` |
| `focus-halo` / `deep` | 13.20:1 | Pass 3:1 indicator contrast | Required clearly visible adjacent indicator on `deep` |
| `focus-halo` / `action` | 8.33:1 | Pass 3:1 separation | Inner focus halo |
| `deep` / `selected-bg` | 10.32:1 | Pass normal and large text | Selected text |
| `selected-ink` / `selected-bg` | 5.05:1 | Pass normal and large text | Selected-state label/border |
| `error` / `error-bg` | 5.84:1 | Pass normal and large text | Error messaging |
| `warning` / `warning-bg` | 5.66:1 | Pass normal and large text | Warning messaging |
| `success` / `success-bg` | 5.44:1 | Pass normal and large text | Success messaging |
| `info` / `info-bg` | 5.83:1 | Pass normal and large text | Informational messaging |

### Contrast rules

- Normal text targets at least 4.5:1; large text may use the 3:1 WCAG AA threshold only when it genuinely meets the size/weight definition.
- Essential graphical objects, control boundaries, and state indicators target at least 3:1 against adjacent colors.
- `muted` passes normal-text contrast on `shell`, `limestone`, and `paper`, but remains secondary/tertiary only. It is not appropriate for policies, accessibility requirements, essential instructions, errors, prices, or primary content, and must never be artificially weakened through opacity.
- `divider-soft` is decorative. It cannot carry control, grouping, error, selection, or focus meaning alone.
- Links, status, errors, selection, availability, and progress cannot rely on color alone.
- Text over photography is not pre-approved. It requires a measured, stable backing surface or per-asset proof; a gradient is not an automatic solution.
- Disabled controls must remain perceptible and understandable; opacity alone is not an approved token.
- **Light surfaces:** on `shell`, `limestone`, and `paper`, the visible outer focus treatment may use `focus-ink`, with `focus-halo` separation where required.
- **Deep surfaces:** on `deep`, `focus-halo` / `paper` must form the clearly visible adjacent focus indicator. `focus-ink` may remain a secondary accent but cannot be the only indicator because it is only 2.05:1 against `deep`.
- Final focus geometry must be verified during implementation on light surfaces, deep surfaces, controls, imagery-adjacent contexts, and forced-colors/high-contrast mode. No additional decorative focus color is approved.

## 10. Conceptual design-token system

The tokens below define roles and a limited vocabulary. They are not code, component specifications, or a final design-system API.

### Color roles

- Surface: `shell`, `limestone`, `paper`, `deep`
- Ink: `deep`, `secondary`, `muted`, inverse `paper`
- Action: `action`, `action-hover`, `link`
- Boundary: `border-strong`, `divider-soft`
- Interaction: `focus-ink`, `focus-halo`, `selected-bg`, `selected-ink`
- Status pairs: error, warning, success, info

### Type roles

- `display`: rare identity and arrival statements
- `section-heading`: primary editorial hierarchy
- `subheading`: local hierarchy
- `lead`: short editorial introduction
- `body`: all normal reading
- `small`: secondary metadata only
- `label`: fields and short categorical information
- `control`: interactive labels
- `data`: prices, dates, capacity, totals, and comparisons

### Spacing rhythm

Approved base rhythm: **8 units**, with a **4-unit exception** for fine internal alignment.

Candidate conceptual steps:

`4, 8, 16, 24, 32, 48, 64, 96, 128`

Rules:

- Repetition establishes cadence; arbitrary one-off gaps require a content reason.
- The larger steps create “intervals” between narrative movements.
- Dense transactional content may use smaller steps internally but must preserve clear grouping.
- Mobile may reduce scale and reorder groups, but it must not collapse meaningful intervals into visual noise.

### Width roles

Candidate maximum roles for later testing:

| Width role | Candidate maximum | Purpose |
|---|---:|---|
| Reading | 680 px | Long-form prose and policy |
| Transaction | 800 px | Focused forms and booking summaries |
| Standard content | 1120 px | Mixed text/image and structured content |
| Wide content | 1320 px | Image sequences, accommodation comparison, orientation |
| Shell | 1440 px | Overall maximum alignment field; does not prevent intentional image bleed |

These maxima are not universal wrappers. Phase 3 determines composition; Phase 4 determines responsive behavior and fluid margins.

### Border and rule roles

- Essential controls and meaningful boundaries: 1 px equivalent using `border-strong`.
- Editorial separators: 1 px equivalent using `divider-soft`, never required for comprehension.
- Deep-field inverse boundaries require a separately validated light value during implementation; no untested alpha is approved here.
- Heavy outlines, double borders, and ornamental frames are not part of the foundation.

### Radius roles

- `square`: 0 — image frames, editorial fields, structural sections
- `subtle`: 4 px equivalent — controls and compact utility elements
- `contained`: 8 px equivalent — dialogs or genuinely contained utility panels
- Pills are reserved for tags, statuses, or intrinsically compact choices; they are not a default button or card shape.

### Shadow roles

- No shadow by default.
- One restrained ambient elevation may be developed for overlays, menus, or dialogs where separation is functionally necessary.
- Shadow must not be the only boundary and must not simulate glossy “luxury” surfaces.

### Image-ratio roles

| Ratio | Proposed role |
|---|---|
| 21:9 or approximately 2.33:1 | Rare horizon/arrival field; crop must be independently approved for small screens |
| 3:2 | Default landscape editorial image |
| 4:5 | Portrait counterpoint, people, material, or detail |
| 1:1 | Close material/detail or compact editorial accent |
| 4:3 | Transactional thumbnail, comparison, and practical property view |

Ratios are a disciplined library, not a requirement to use every ratio on every route.

## 11. Grid and alignment principles

- Use a conceptual 12-column wide grid, 8-column intermediate grid, and 4-column narrow grid as composition scaffolding. These are not final breakpoints or CSS definitions.
- Align headings, facts, media edges, and controls to recurring datums so irregular compositions still feel deliberate.
- Permit asymmetry when it supports the shade-to-horizon movement or creates an editorial counterpoint.
- Do not let asymmetry change reading order or separate labels from their values.
- Use a stable reading measure inside the larger grid; long paragraphs should not inherit image width.
- Candidate gutters are 24 px wide, 20 px intermediate, and 16 px narrow. Phase 4 must test and adjust them with actual content and device widths.
- Candidate outer margins are fluid: approximately 24–32 px at narrow/intermediate sizes and 48–80 px at wide sizes. These are guardrails, not final breakpoint rules.
- Full-bleed media may leave the shell only when crop, loading, text independence, and safe-area behavior are validated.
- Avoid a universal card grid. Prefer alignment, rules, typography, and spacing for grouping; use a contained panel only where its boundary communicates function.

## 12. Composition principles without route layouts

### Discovery compositions

- Create a legible sequence of atmosphere, property truth, spatial orientation, hospitality, and planning—not a stack of promotional modules.
- Alternate perceptual distance: broad place, human scale, material detail, operational clarity.
- Keep display language short enough that typography does not become a substitute for content.
- Allow an image to lead only when essential information remains available without it.
- Use open surface fields and measured intervals before adding borders or containers.
- Price, capacity, access, season, and availability-entry points should appear where relevant rather than being hidden in a separate “practical” aesthetic.

### Transaction compositions

- Prefer a stable, narrower task field with direct labels, visible state, and predictable alignment.
- Place changeable booking facts in the sans-serif data system.
- Keep rate, inclusions, occupancy, taxes/fees status, cancellation terms, and total visually distinguishable without relying on tiny type or muted color.
- Keep progress and error recovery explicit.
- Use photography sparingly as orientation and confirmation, never as competition for form completion.
- Preserve the same surfaces, type pairing, datums, and measured rhythm so booking does not feel outsourced.

### Prohibited compositional shortcuts

- A single centered hero formula cloned across routes
- Alternating left-image/right-text sections as an automatic page generator
- Masonry used only to imply editorial luxury
- Horizontal scroll for essential information
- Hover-dependent disclosure
- Promotional overlays covering image subjects or booking facts
- Long copy hidden solely for aesthetic tidiness

## 13. Discovery and transaction: one identity, two densities

| Dimension | Discovery mode | Transaction mode | Shared DNA |
|---|---|---|---|
| Primary aim | Understand place, fit, and hospitality | Complete a clear task and make an informed commitment | Directness and considered pace |
| Typography | Newsreader has greater presence | Manrope dominates; Newsreader limited to orientation | Same families and natural case |
| Density | Open, sequenced, editorial | Compact but not cramped | Same spacing rhythm at different steps |
| Surfaces | `shell`, `limestone`, selective `deep` fields | `paper` and `shell`, clear boundaries | Same palette and contrast rules |
| Imagery | Narrative sequence | Small, factual, supporting | Same provenance and color treatment |
| Alignment | Asymmetric options and long datums | Stable field and data alignment | Recurring horizontal datum |
| Motion | Optional, progressive, non-essential | Minimal state feedback only | Reduced-motion and no-motion integrity |
| Copy | Place, accommodation, journey, fit | Dates, guests, rate, policy, total, validation | Same honest voice; no euphemism |

The visual distinction is density and emphasis—not a separate booking brand.

## 14. Photography and image language

### Subject hierarchy

1. Real San Vicente coast, terrain, weather, journey, and contextual geography
2. Approved fictional Dalisara architecture, accommodation, pools, gardens, and interiors presented with maximum realism inside the approved disclosure boundary
3. Filipino coastal food, materials, craft, and service details with accurate provenance
4. Human-scale hospitality and activity, including access and weather realities
5. Original orientation illustration and property map

### Framing

- Favor human eye level: standing, seated, or walking viewpoints that explain scale.
- Use a natural 28–50 mm equivalent visual feel for most scenes; avoid exaggerated ultra-wide interiors.
- Aerial imagery is occasional orientation evidence, not the default authority.
- Horizon placement may be low or near a third; systematic dead-center horizons are avoided.
- Preserve sheltered foregrounds, thresholds, paths, and material edges that make the grove-to-shore sequence visible.
- Do not crop away accessibility features or operational constraints when the image's purpose is informational.

### Light and grade

- Neutral-warm and medium-contrast, preserving shadow information and wet highlights.
- Deep greens remain varied; water and sky are not shifted toward artificial cyan.
- Avoid orange-teal grading, lifted black “film” presets, excessive grain, and uniform golden-hour dependence.
- Include overcast, rain, post-rain, shaded midday, early light, and calm evening conditions.
- Skin tone and food color fidelity outrank palette matching.

### Human presence

- Use people to show scale, access, hospitality, and lived pace—not generic romance or aspirational performance.
- Prefer unforced actions, partial figures, hands, silhouettes, or contextual groups where consent and releases are documented.
- Avoid staged “perfect couple,” tokenized staff, appropriative ceremony, and identifiable guests without appropriate releases.
- Do not imply that a pictured person endorses Dalisara unless that permission exists.

### Material and food

- Use close detail to reveal wood, stone, textile, planting, wet surfaces, cooking, and table setting.
- Materials must be plausible for the approved fictional property but cannot be described as installed fact unless canon establishes them.
- Food should appear culturally and seasonally credible; the image cannot invent a named menu item or inclusion.

## 15. Image sequencing

The preferred narrative sequence is:

**establish place → enter shade → reveal space → show human scale → inspect material or hospitality detail → return to horizon or planning fact**

Rules:

- Sequences should alternate distance, light, and information instead of repeating the same scenic value.
- Each image needs a defined job: establish, orient, explain, compare, prove, or humanize.
- Do not use two nearly equivalent coast images where one coast image and one journey/access image communicate more.
- Accommodation sequences should include exterior/threshold, sleep/living scale, bathroom or practical facility, terrace/outlook, and a plan/orientation aid when obtainable.
- Dining sequences should move from place to preparation/detail to service context, without implying an unapproved dish.
- Wellness and experience imagery must not imply medical outcomes, guaranteed wildlife, guaranteed weather, or unrestricted participation.
- Seasonal and wet-weather images are part of the core library, not an apologetic appendix.

## 16. Asset sourcing, provenance, and fiction disclosure

### Source strategy by asset class

| Asset class | Preferred production route | Acceptable temporary route | Required record |
|---|---|---|---|
| Actual San Vicente destination | Commissioned local photography | Asset-specific licensed editorial/reference image | Location, creator, license/release, date, permitted use, modifications |
| Fictional Dalisara property | Commissioned or generated fictional visualization with clear, appropriately placed disclosure consistent with the Project Note / Concept Disclosure boundary | Deliberately labeled placeholder | Prompt/creator, source inputs, usage rights, disclosure location where required, edit history |
| Food/material/weather | Commissioned photography | Properly licensed stock with truth and release check | Creator/source, license, subject/property/model release where relevant |
| People/service/activity | Commissioned photography with releases | Licensed stock only if non-misleading | Model/property release, allowed contexts, identity/endorsement check |
| Property map/illustration | Original commissioned or in-house illustration | Low-fidelity labeled diagram | Creator, source geography, license, version, accessibility alternative |

The image library must label every asset as one of these provenance classes: **fictional Dalisara representation; verified San Vicente destination photography; generic licensed editorial atmosphere; illustration; or temporary Fixture**. A Fixture is test/development evidence only and must not be allowed to drift into production presentation.

### Source feasibility findings

- Unsplash and Pexels permit broad commercial reuse under their respective licenses, but neither license automatically resolves all rights involving recognizable people, brands, artworks, private property, or implied endorsement. Each candidate still requires an asset-level review.
- Wikimedia Commons can provide verifiable destination material, but every file's specific license and attribution/share-alike obligations must be followed. A verified example, `Long Beach in San Vicente.JPG`, is a real San Vicente image under CC BY-SA 4.0; at 1200 × 800 it may be insufficient for a large arrival image and is evidence of category obtainability, not a selected production asset.
- Adobe Stock is a plausible paid source under its standard licensing terms, but no vendor, subscription, or asset is approved by this proposal.
- Public tourism and local-government pages are reference sources only unless explicit reuse rights are documented. Public visibility is not permission to republish.

### Mandatory provenance manifest fields

- Asset identifier and descriptive name
- Real location, fictional representation, illustration, stock, or placeholder classification
- Creator and source URL
- Acquisition date and exact license/version
- Invoice or release reference when applicable
- Attribution text and placement requirement
- Permitted edits, channels, duration, territory, and audience limits
- Model, property, artwork, trademark, and cultural-sensitivity review
- Disclosures required near the asset or in the Project Note
- Crops/derivatives and their relationship to the source
- Final approval owner and date

No candidate image becomes a production asset merely because it is free to download.

### Public disclosure rule

Dalisara follows **maximum presentation realism + clear fictional/simulation disclosure where misunderstanding could have material consequence**. Approved fictional facts and imagery may appear naturally in the immersive resort experience. The Project Note / Concept Disclosure and other consequential-boundary disclosures carry the general public truth obligation; ordinary fictional property imagery does not require a repeated per-image label by default.

Per-image disclosure is required only when omission would materially misrepresent a real place, person, or property; the image could reasonably be interpreted as documentary evidence of an existing property; licensing/source terms require attribution or disclosure; or another approved truth or safety requirement makes it necessary. Internal provenance classification remains mandatory for every asset.

## 17. Property map and orientation language

The property map should feel like a hospitality orientation drawing rather than cadastral, GIS, theme-park, or decorative treasure-map art.

### Approved visual principles

- Warm `shell` or `limestone` ground, deep-green linework, restrained low-saturation area fills
- Clear grove, arrival, accommodation, public-space, pool, shore, and service relationships
- Simple landform and planting cues only when they improve orientation
- Consistent, horizontal Manrope labels at readable size
- Accessible route distinguished by label and line pattern as well as color
- Step, slope, soft-sand, upper-beach, and assisted-feature information represented honestly when approved data exists
- A visible north/orientation cue and plain-language legend when useful
- No decorative compass rose, fantasy iconography, or over-illustrated wildlife
- No promise of scale or travel time unless based on verified plan data

The later map must be capable of naming and relating the approved fictional zones without changing their canon: **Arrival Grove, Grove Quarter, Family Garden, Social Heart, Shore Line, Pool Villa Garden, Quiet North, Dalisara Houses, and the relevant Service Edge**, together with the coast relationship, primary guest route, and accessible route.

The map must have an equivalent structured text description. It cannot be the sole source of accessibility or route information.

## 18. Navigation, controls, iconography, and status principles

### Navigation

- Manrope 500–600, natural case, clear spacing, and an explicit current state
- Primary labels favor approved visitor language over internal resort terminology
- Active state uses at least two cues, such as position plus underline/weight; color alone is insufficient
- Hover may deepen the underline, ink, or boundary without moving the label; it is never the sole affordance
- Focus is always visible and follows a logical sequence
- Navigation over unmodified photography is not pre-approved. A stable `shell`, `paper`, or `deep` backing field must protect legibility when navigation meets discovery imagery.
- Mobile navigation is not assumed to be a scaled desktop overlay; Phase 4 must establish its own readable information and interaction order

### Controls

- Primary action: `action` field with `paper` text
- Secondary action: strong boundary and explicit label
- Text action: link color plus underline or equivalent persistent non-color cue
- Rectilinear or subtly rounded geometry; no universal pills
- Aim for approximately 44 × 44 px interaction areas. Never rely on a target below WCAG 2.2's 24 × 24 px minimum without a documented exception or sufficient spacing.
- Labels persist; placeholders do not replace labels
- Error, help, requirement, loading, empty, retry, and success states require text
- Pointer hover is an enhancement, never the only reveal or state

### Iconography

- Introduce icons only where they improve scanning, orientation, state recognition, or compact amenity communication.
- Candidate form: 20/24 px grid, approximately 1.5–2 px optical stroke, restrained rounded joins, minimal internal detail.
- Icons are paired with text for navigation, critical actions, availability, policy, access, and errors.
- No icon package or production set is selected in Phase 2.
- Amenity icons must describe approved facts, not invent features.

### Status

- Status pairs use icon/shape, explicit label, and color.
- Error red is not used as brand emphasis; warning amber is not used as decorative gold.
- Availability, selected dates, and rate states must remain understandable in grayscale and forced-colors conditions.

## 19. Responsive art-direction guardrails for Phase 4

This section defines what Phase 4 must protect. It does not define final breakpoints, layout rules, or route-specific compositions.

The approved later verification baseline is **360 × 800, 390 × 844, 768 × 1024, 1366 × 768, and 1440 × 900+**. These are test viewports, not implementation breakpoints.

- Treat narrow screens as an independent reading and task context, not a reduced desktop canvas.
- Preserve the shade–interval–reveal idea through order, crop, rhythm, and contrast rather than literal horizontal expanse.
- Reorder media and text when needed to preserve narrative and semantic order; DOM, focus, and reading order must remain coherent.
- Protect the reading measure and tap target before protecting decorative whitespace.
- Reduce or replace wide panoramas when a narrow crop loses meaning. Art-directed alternatives must share provenance and disclosure.
- Do not place essential text over images merely to save vertical space.
- Let utility facts move earlier on small screens if that improves decision-making.
- Avoid horizontal scrolling for rates, policies, comparisons, maps, and booking progress; transform rather than shrink.
- Keep full-price and policy context visible near the relevant choice.
- Respect safe areas, browser chrome, dynamic viewport behavior, text zoom, orientation change, and on-screen keyboard obstruction.
- Optimize or defer non-critical images before truncating content.
- Validate real long labels, peso prices, dates, guest counts, accessibility paragraphs, error messages, and translated/proper names.
- Phase 4 must decide breakpoints from content failure, not from device-brand presets.

## 20. Motion and optional-atmosphere guardrails

Motion is not required for the identity to work. The animation-off experience is the baseline.

### Motion guardrails for later phases

- Motion may clarify spatial continuity, navigation state, progressive disclosure, or direct manipulation.
- Motion may not delay access to content, mask loading, obstruct navigation, or become the only indication of state.
- Use opacity, transform, or other implementation techniques only after actual performance and accessibility testing.
- Avoid scroll-jacking, perpetual ambient movement, autoplay video, parallax dependency, pointer-follow effects, and motion coupled to reading speed.
- Booking uses only functional feedback: state change, validation, progress, loading, confirmation, and recovery.
- All content and tasks must work with animation disabled and with `prefers-reduced-motion`.
- Reduced motion means removing non-essential travel and continuous movement, not simply making it faster.
- Exact durations, easings, sequences, and triggers are deliberately deferred to Phase 6.

### Optional atmosphere

Approved default: **no heavy atmospheric technology**.

- No WebGL, particle field, generative canvas, ambient video, or equivalent system is justified by the visual foundation.
- Phase 7 may consider a minimal atmosphere only if earlier phases already meet correctness, accessibility, responsive, content, and performance requirements.
- Any optional atmosphere must be removable without changing hierarchy, comprehension, interaction, or brand recognition.

## 21. Accessibility foundation

- Target WCAG 2.2 AA as the minimum conformance direction.
- Preserve semantic heading hierarchy and a logical reading/focus order regardless of visual asymmetry.
- Use real text, not text baked into images.
- Maintain 4.5:1 normal-text contrast and 3:1 large-text contrast; validate essential non-text boundaries at 3:1.
- Use non-color cues for links, selection, status, error, availability, and progress.
- Provide strong, persistent keyboard focus across light, deep, image-adjacent, and status surfaces.
- Aim for 44 × 44 px targets while respecting the WCAG 2.2 AA minimum and exceptions.
- Support zoom, reflow, text spacing, forced colors, high contrast, reduced motion, keyboard-only use, touch, coarse pointer, and screen magnification.
- Write useful alternative text by image purpose; decorative images use the appropriate empty alternative.
- Provide text equivalents for maps and any data communicated graphically.
- Captions/transcripts are required for later approved time-based media.
- Do not demote access, transport, policy, seasonal, or error information into small, low-contrast “fine print.”
- Accessibility imagery and copy must describe the approved limits honestly: step-free public spine and approved accessible configurations do not imply independently accessible soft sand or accessible swimming.

## 22. Performance foundation

The visual foundation is designed to fit the approved initial-transfer budgets, but exact proof requires later implementation and real assets.

### Budget-aware decisions

- Two font families, minimal upright weights, WOFF2 self-hosting, and a strict 160 KiB aggregate gate
- No runtime font CDN request
- No third-party script by default
- Static poster/image over hero video
- Limited image-ratio library for predictable renditions and cropping
- Editorial image sequences with explicit jobs rather than image quantity for its own sake
- No heavy atmosphere or mandatory client-rendered visual system
- No icon package selected before actual need and bundle cost are known
- Booking imagery remains secondary to utility and its stricter 1.0 MiB / 250 KiB LCP targets

### Later proof required

- Exact font, image, CSS, JavaScript, and total transfer measurements
- LCP candidate identified and validated per representative route class
- Responsive source selection and crop quality
- Intrinsic dimensions and layout-shift measurements
- Lazy-loading behavior that does not delay the LCP asset
- Decode/render cost on representative mobile hardware and constrained networks
- Failure behavior when images, fonts, JavaScript, or optional media do not load

Visual ambition must be reduced before an approved performance budget is exceeded.

## 23. Representative canonical-content validation

The approved system was evaluated conceptually against real approved content, not placeholder lorem ipsum. This is a foundation test; it is not a rendered comp or browser test.

### Canonical stress strings used

The following strings are retained or assembled only from approved canonical sentences and values for visual-foundation stress testing; they are not newly approved marketing copy:

- **Accommodation long-copy fixture:** “The resort's primary coastal accommodation. 64 m² guest interior, plus covered terrace. Sea-facing or coast-filtered view depending on planting. No unit is marketed as owning or privatizing the beach. Large openings lead to a deep terrace; the guest experiences coast, weather, and vegetation from sheltered outdoor space.” It was evaluated alongside `2 adults`, `3 guests total`, `1 child`, and `₱32,000`.
- **Accessibility long-copy fixture:** “A firm, stable step-free route connects arrival drop-off, reception, accessible accommodations, The Shore Kitchen, Canopy Bar, Main Pool deck, accessible public restrooms, Wellness House, and Movement Pavilion. A firm boardwalk reaches the upper beach edge. Soft sand and sea entry remain natural barriers. A beach wheelchair is available on request with staff assistance, but Dalisara does not promise independent wheelchair movement across all sand, accessible swimming entry, or a fully barrier-free shoreline.”
- **Getting Here / destination fixture:** “Puerto Princesa is the most reliable planning gateway for the concept. San Vicente LGU publishes road journeys from Puerto Princesa in an approximate 2.5–4 hour range depending on transport and conditions. Direct San Vicente aviation must therefore be treated as date-sensitive rather than permanently available or permanently absent.” It was evaluated with the fictional transfer value `₱9,500 one way for up to 4 guests`.
- **Season / policy fixture:** “Each stay night is priced according to the season containing that specific calendar night. The check-out date is not itself a stay night.” It was evaluated with the approved 30 October–3 November cross-season example and the approved 14-day cancellation boundary.

Separately, **“Check-out must be after check-in.” is a NON-CANONICAL UX VALIDATION FIXTURE**. It is used only to stress-test error typography, error surfaces, focus/error recovery, and control hierarchy. It is not approved resort canon and may be refined during later UX work.

| Canonical content class | Representative content | Foundation behavior | Result / weakness exposed |
|---|---|---|---|
| Brand | “The coast, at a slower measure.” / “Space to settle into the coast.” | Newsreader in natural case, short measure, no decorative italic or all caps | Strong fit; must not be repeated as generic hero treatment on every route |
| Property truth | 32 accommodations; grove-to-shore; shade-to-horizon arrival | Editorial heading plus Manrope fact line and sequence language | Supports concept without inventing a property diagram |
| Accommodation | Shore Pavilion; 64 m²; 2 adults standard; maximum 3 total / 2 adults / 1 child; king bed/daybed/crib; deep terrace; approved bath features; Green Season from ₱32,000 | Newsreader names and introductions; Manrope aligns capacity, amenity, and price data | Strong division of expression and utility; capacity needs explicit structured hierarchy |
| Long accommodation copy | Approved Shore Pavilion descriptive paragraph | 17–18 px Manrope at approximately 62–72 characters and full contrast | Supports comfortable reading; final line breaks and font rendering not yet testable |
| Dining | The Shore Kitchen; contemporary Filipino coastal; open/sheltered; breakfast, lunch, and dinner | Editorial name with compact structured meal/service facts | Avoids relying on food imagery to convey service facts |
| Wellness | Wellness House; four treatment rooms; approved non-medical framing | Clear prose and status language, not muted caption treatment | Supports responsible claims; final treatment menu remains deferred |
| Experience | First Light Paddle with duration, conditions, and approved wet-weather alternative | Image may establish mood; text remains primary for duration and conditions | Works without guaranteed-weather imagery |
| Journey | Puerto Princesa as reliable gateway; approximately 2.5–4 hours by road depending on conditions; Dalisara transfer ₱9,500 for up to four guests | Manrope data roles, info/warning surfaces, readable long planning prose | Strong fit; date-sensitive flight facts require verification/status system |
| Booking inputs | 22 Aug 2026; 3:00 PM; guest counts; Flexible / Advance / Stay Longer | Manrope controls and tabular numeric treatment where verified | Strong utility; exact controls and narrow behavior belong to later phases |
| Booking decision | ₱32,000 rate; inclusions; policy; total; 14-day boundary example (22 Aug stay → 8 Aug boundary; 9 Aug non-refundable) | Strong hierarchy, paper surface, non-muted policy, explicit state | Supports informed commitment; exact availability fixture calendar remains unresolved |
| Non-canonical UX validation fixture | “Check-out must be after check-in.” | Error pair plus text adjacent to the affected fields, focus recovery, and control hierarchy | Useful stress fixture only; not resort canon and open to later microcopy refinement |
| Accessibility | Approved step-free public spine, accessible Grove and Family configurations, pool lift/equivalent, firm boardwalk to upper beach, and soft-sand/sea limitations | Full body text, deep ink, structured headings, map text equivalent | Strong fit; must never be collapsed or placed in low-contrast fine print |
| Seasonal honesty | Rain, wet-weather alternatives, changing transport/sea conditions | Warning/info roles and weather-inclusive imagery | Visually differentiating caution from error is supported |

### Weaknesses identified by the content test

1. `muted` now passes normal-text contrast on all approved light surfaces, but its tertiary role must still be enforced so essential content is never visually demoted.
2. Newsreader is unsuitable as the main UI or policy face; the system depends on enforcing role separation.
3. The preferred Manrope files, exact glyph set, hinting, and transfer size remain untested.
4. A horizontal identity can become weak or generic on narrow screens unless Phase 4 deliberately reinterprets it through crop, order, and rhythm.
5. Final image-library coherence cannot be proven until candidate production assets or a commissioned brief exist.
6. Fictional property visuals require complete internal provenance and clear, appropriately placed disclosure consistent with the approved Project Note / Concept Disclosure boundary; aesthetic realism cannot be allowed to create material factual ambiguity.
7. Long booking policies and accessibility explanations require real browser testing before typography or density can be finalized.

## 24. Readiness assessments

Only the approved assessment vocabulary is used below.

### A. Animation-off experience — `SUPPORTED BY FOUNDATION`

The identity rests on color, typography, spacing, sequence, contrast, imagery, and explicit information. Motion is optional and no hierarchy or task requires it.

### B. Photo-placeholder experience — `SUPPORTED BY FOUNDATION`

The surface, type, datum, rhythm, structured facts, and disclosure system remain coherent without final photography. Placeholders must retain aspect ratio, purpose labels, and fictional/real classification; they must not be mistaken for production assets.

### C. Mobile-independent experience — `SUPPORTED BY FOUNDATION`

The foundation explicitly permits reordering, alternate crops, media reduction, earlier utility facts, and independent narrow-screen composition. The actual Phase 4 result is not yet testable, but the system does not depend on desktop geometry.

### D. Booking-utility experience — `SUPPORTED BY FOUNDATION`

The system gives Manrope, high-clarity surfaces, strong boundaries, explicit state pairs, data alignment, full policy contrast, and minimal motion priority over atmosphere. Actual forms and task completion remain later-phase work.

## 25. Risks and unresolved implementation evidence

| Risk | Current assessment | Required resolution before dependence |
|---|---|---|
| Manrope production artifact pinning | Preferred Google Fonts/OFL source route is approved; exact artifact is not yet selected | Pin repository/source, commit or release where available, files, OFL copy, acquisition date, and resulting WOFF2 files before production dependence |
| Total font transfer | Not yet measured | Acquire only during authorized implementation; subset under the pinned OFL workflow and measure against the 160 KiB gate |
| Small-size browser rendering | Not yet tested | Test the pinned Google Fonts/OFL files; use the approved fallback if an objective gate fails |
| Destination-image resolution and rights | Category is obtainable; production library not selected | Asset-level review or commission, releases, provenance manifest |
| Fictional property image truth | Foundation supports maximum realism and consequential-boundary disclosure; execution can still mislead | Preserve internal asset classification and establish clear, appropriately placed Project Note / Concept Disclosure treatment before publication; add per-image disclosure only where materially required |
| Narrow-screen interpretation | Foundation supports independence; exact result not tested | Phase 4 content-led responsive prototypes and browser checks |
| Text over images | No blanket approval | Per-asset contrast and crop proof or opaque backing surface |
| Status colors in real controls | Ratios support the approved foundation; actual states are not implemented | Keyboard, forced-colors, zoom, and error-recovery testing |
| Final route originality | Concept is differentiated; final compositions do not exist | Phase 3 originality audit against repetition and reference imitation |

## 26. Approved owner-decision groups

On 22 August 2026, the owner approved all seven material Phase 2 decision groups subject only to the surgical corrections incorporated in this document. This approval closes Phase 2 but does not begin Phase 3.

### Approval group 1 — VISUAL IDENTITY DIRECTION

**Approved direction:** **Measured Horizon: Shade, Interval, Reveal** is the single visual concept and internal design rationale.

**Rationale:** It translates approved Dalisara territory and arrival logic into form without adding a public brand claim. It remains recognizable without animation, tropical-blue shorthand, or fictional architecture imagery.

**Tradeoffs:** The concept depends on disciplined whitespace, art direction, and typography. Poor execution could become generic minimalism; excessive horizontal composition could weaken narrow screens.

**Owner decision:** `APPROVED` — concept name, emotional tone, formal behaviors, and anti-cliché boundaries in Sections 3–4.

### Approval group 2 — TYPOGRAPHY SYSTEM

**Approved direction:** Newsreader + Manrope is preferred, with Newsreader + Source Sans 3 as the single conditional fallback and the Google Fonts/OFL Manrope build as the preferred future subsettable production source. Exact files remain subject to implementation acceptance gates.

**Rationale:** The pairing separates warm editorial expression from exact planning and booking utility while remaining self-hostable from legitimate sources.

**Tradeoffs:** The Google Fonts/OFL Manrope artifact requires exact pinning and later acceptance testing. Two families cost more than one; style count must remain minimal. Manrope V5 cannot be substituted casually because its modification restrictions differ.

**Owner decision:** `APPROVED` — family pairing, fallback conditions, provenance rule, roles, weight policy, capitalization, conceptual scale, and implementation acceptance gates in Sections 5–7.

### Approval group 3 — PALETTE / SEMANTIC COLOR SYSTEM

**Approved direction:** The corrected exact palette and semantic restrictions are approved, including `muted #586760`, `border-strong #708078`, and the contextual light/deep focus treatment.

**Rationale:** The palette is warm and coastal without resort-blue or gold shorthand, provides a deep structural field, and numerically supports readable text, controls, focus, selection, and status pairs.

**Tradeoffs:** The low-saturation system relies on composition and imagery for vitality. Printed color and text-over-image usage are not established.

**Owner decision:** `APPROVED` — colors, semantic roles, and corrected contrast/focus rules in Sections 8–9.

### Approval group 4 — PHOTOGRAPHY / IMAGERY SYSTEM

**Approved direction:** The real-destination / fictional-property truth distinction, maximum-presentation-realism disclosure boundary, human-scale and weather-aware image language, five image-ratio families, sequencing model, provenance manifest, and original orientation-map direction are approved.

**Rationale:** It prevents competitor imagery and fictional property rendering from becoming misleading, while giving the brand a distinctive narrative beyond sunny coast views.

**Tradeoffs:** Commissioned local/property imagery has higher cost and lead time. Stock and Commons assets lower acquisition friction but can be less coherent, lower resolution, or carry additional rights obligations.

**Owner decision:** `APPROVED` — subject hierarchy, framing/grade, human-presence rules, image ratios, sequencing, sourcing hierarchy, appropriately placed fiction disclosure, and provenance requirements in Sections 10 and 14–17.

### Approval group 5 — SPACING / GRID / COMPOSITION FOUNDATION

**Approved direction:** The 8-unit rhythm, limited width/radius/border/shadow roles, conceptual 12/8/4 grid, recurring datum, restrained asymmetry, and rejection of universal card/grid templates are approved.

**Rationale:** These constraints can create measured pacing and visual distinction without prescribing final page layouts.

**Tradeoffs:** The sparse vocabulary gives less room for local decoration and requires strong content editing. Candidate widths and gutters still require real-content validation.

**Owner decision:** `APPROVED` — Sections 10–12 as later composition constraints rather than final layout specifications.

### Approval group 6 — DISCOVERY VS TRANSACTION VISUAL LANGUAGE

**Approved direction:** One identity with two densities is approved: editorial, image-sequenced discovery and sans-dominant, highly explicit transaction.

**Rationale:** It preserves emotional continuity while letting booking prioritize rate, date, occupancy, policy, total, validation, and recovery.

**Tradeoffs:** Booking will intentionally be visually quieter than discovery. Too much editorial carryover would harm task clarity; too little would feel outsourced.

**Owner decision:** `APPROVED` — mode distinction and shared-DNA rules in Section 13.

### Approval group 7 — RESPONSIVE FOUNDATION / VISUAL INTERACTION GUARDRAILS

**Approved direction:** Narrow-screen independence, control/navigation/icon/status principles, accessibility visual rules, the animation-off baseline, reduced-motion requirements, and the no-heavy-atmosphere default are approved as later-phase guardrails.

**Rationale:** These rules protect utility, accessibility, performance, and originality without pre-deciding Phase 4 layouts or Phase 6 motion.

**Tradeoffs:** Responsive art direction will require more deliberate media selection than simple scaling. The system intentionally forgoes spectacle unless later evidence justifies it.

**Owner decision:** `APPROVED` — Sections 18–22 as later-phase guardrails, with Phase 4 owning actual responsive composition, Phase 6 owning detailed motion, and Phase 7 owning optional atmosphere.

## 27. Approved decision-token summary

**APPROVED — PHASE 2 VISUAL FOUNDATION**

| Foundation category | Approved value or direction |
|---|---|
| Concept | `MEASURED HORIZON — SHADE / INTERVAL / REVEAL` |
| Typography | `NEWSREADER 400–500` display/editorial + `MANROPE 400–600` body/UI/data; risk fallback `NEWSREADER + SOURCE SANS 3` |
| Typography acquisition/budget | `NEWSREADER: OFFICIAL PRODUCTION TYPE/OFL`; `MANROPE: GOOGLE FONTS/OFL PREFERRED PRODUCTION SOURCE`; exact artifact pinned; self-hosted WOFF2; `≤160 KiB INITIAL TOTAL`; Manrope V5 not modified/subsetted without permission |
| Color tokens | `SHELL #F5F1E8`; `LIMESTONE #E8E1D5`; `PAPER #FFFDF8`; `DEEP #17342D`; `MUTED #586760`; `BORDER-STRONG #708078`; `ACTION #1E5648`; `FOCUS-INK #9F3F1E`; semantic status pairs in Section 8 |
| Spacing scale | `4 / 8 / 16 / 24 / 32 / 48 / 64 / 96 / 128`; 8-unit rhythm with 4-unit detail exception |
| Width/layout roles | Reading `680`; transaction `800`; standard `1120`; wide `1320`; shell `1440`; conceptual `12 / 8 / 4` columns |
| Border/divider | `1 px` equivalent; `BORDER-STRONG #708078` for meaning; `DIVIDER-SOFT #C9C4B9` decoration only |
| Radius | `0 / 4 / 8`; pills by semantic exception |
| Shadow/elevation | `NONE BY DEFAULT`; one restrained functional overlay elevation may be tested later |
| Image-ratio families | Horizon `21:9`; landscape `3:2`; portrait `4:5`; detail `1:1`; transaction `4:3` |
| Image truth | `REAL DESTINATION / APPROVED FICTIONAL PROPERTY / FULL INTERNAL PROVENANCE / APPROPRIATELY PLACED CONSEQUENTIAL DISCLOSURE` |
| Discovery/transaction | `EDITORIAL + SEQUENCED + SPACIOUS` / `EXPLICIT + ALIGNED + SANS-DOMINANT` |
| Responsive/motion/atmosphere | `INDEPENDENT ART DIRECTION`; `ANIMATION-OFF BASELINE`; `NO HEAVY TECHNOLOGY BY DEFAULT` |

## 28. Source register and reasoning separation

The entries below distinguish externally supported facts, reference observations, and Dalisara recommendations. Reference sites are not templates and no composition, copy, code, or asset is approved for copying.

### Typography and licensing

1. **Source fact:** Production Type describes Newsreader as designed for continuous on-screen reading, commissioned for Google Fonts, available in optical sizes, and open-sourced under SIL OFL 1.1.
   **Source:** [Production Type — Newsreader](https://productiontype.com/font/newsreader/newsreader-display), [official Newsreader repository](https://github.com/productiontype/Newsreader)
   **Dalisara recommendation:** Use Newsreader only for display/editorial roles, subject to exact-file and budget testing.

2. **Source fact:** Google's font source records Manrope as a variable family in its open-source collection; the associated Google Fonts distribution is under SIL OFL. The current creator site separately publishes Manrope V5 under a creator-specific license that permits personal/commercial use and embedding but restricts modification and derivative font files.
   **Source:** [Google Fonts Manrope upstream record](https://github.com/google/fonts/blob/main/ofl/manrope/upstream_info.md), [Manrope creator site](https://www.sharanda.com/manrope), [Google Fonts Manrope license copy](https://github.com/expo/google-fonts/blob/main/font-packages/manrope/LICENSE_FONT)
   **Approved Dalisara direction:** Use a pinned Google Fonts/OFL Manrope build as the preferred future subsettable production source. Retain Manrope V5 only as a researched alternative; never mix sources, and never modify or subset V5 without license permission for the exact operation or additional permission.

3. **Source fact:** Adobe's official Source Sans and Source Serif repositories distribute the families under SIL OFL 1.1.
   **Source:** [Adobe Source Sans](https://github.com/adobe-fonts/source-sans), [Adobe Source Serif](https://github.com/adobe-fonts/source-serif)
   **Dalisara recommendation:** Use Source Sans 3 only as the defined body/UI fallback; do not add it as a third active family.

4. **Source fact:** Fraunces is an open-source variable display family with optical axes and intentionally expressive character.
   **Source:** [official Fraunces repository](https://github.com/undercasetype/Fraunces)
   **Dalisara recommendation:** Reject it for this concept because its conspicuous softness competes with Dalisara's material restraint.

### Accessibility

5. **Source fact:** WCAG 2.2 defines AA contrast requirements including 4.5:1 for normal text, 3:1 for qualifying large text, and 3:1 for essential non-text graphical objects and UI components. It also includes an AA target-size minimum of 24 × 24 CSS pixels with defined exceptions.
   **Source:** [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [W3C Target Size (Minimum) understanding](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
   **Dalisara recommendation:** Meet those thresholds as a floor, aim around 44 × 44 px controls, and use a high-visibility two-color focus treatment.

6. **Source fact:** W3C's focus-indicator technique describes author-provided visible focus with at least a 3:1 change in contrast.
   **Source:** [W3C Technique G195](https://www.w3.org/WAI/WCAG22/Techniques/general/G195)
   **Dalisara recommendation:** Use a light inner halo plus `focus-ink` outer indicator to survive varied surfaces, subject to implementation checks.

### Image rights and availability

7. **Source fact:** Unsplash permits broad free commercial and non-commercial use under its license, but its terms note that additional rights can apply to depicted people, brands, artworks, or property.
   **Source:** [Unsplash License](https://unsplash.com/license)
   **Dalisara recommendation:** Treat Unsplash as a candidate source only after asset-level subject, release, truth, and provenance review.

8. **Source fact:** Pexels permits broad free use, while prohibiting uses such as implied endorsement, offensive depiction of identifiable people, and unaltered redistribution or resale.
   **Source:** [Pexels License](https://www.pexels.com/license/)
   **Dalisara recommendation:** Apply the same asset-level review; do not use generic stock as documentary Dalisara property evidence.

9. **Source fact:** Wikimedia Commons requires reusers to follow the license attached to each file, which may include attribution and share-alike duties. `Long Beach in San Vicente.JPG` is identified as San Vicente, Palawan, offered under CC BY-SA 4.0, and available at 1200 × 800.
   **Source:** [Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en), [Long Beach in San Vicente file page](https://commons.wikimedia.org/wiki/File:Long_Beach_in_San_Vicente.JPG)
   **Dalisara recommendation:** Use this only as proof that properly identified destination imagery is obtainable; do not select it as a large production image without resolution, license, and art-direction review.

10. **Source fact:** Adobe publishes standard stock-asset licensing terms for web and marketing uses subject to specified limits.
    **Source:** [Adobe Stock terms](https://www.adobe.com/go/stockterms)
    **Dalisara recommendation:** Keep paid stock as an optional later sourcing route; this visual foundation does not approve Adobe or any purchase.

### Hospitality reference observations

11. **Reference observation:** Patina Maldives combines image-led accommodation discovery with visible scan facts such as size, capacity, and bed configuration.
    **Reference:** [Patina Maldives accommodation](https://patinahotels.com/maldives/accommodation)
    **Dalisara recommendation:** Preserve scan facts in Dalisara's own typographic and compositional language; do not copy Patina's layouts, uppercase treatment, media behavior, or copy.

12. **Reference observation:** Aman's “Plan Your Stay” material moves from a highly atmospheric resort presence into direct practical planning information.
    **Reference:** [Amangiri — Plan Your Stay](https://www.aman.com/resorts/amangiri/plan-your-stay)
    **Dalisara recommendation:** Make the same conceptual shift from discovery to precision, but with Dalisara's approved facts, price transparency, and access candor.

13. **Reference observation:** Six Senses Ibiza presents accommodation imagery alongside descriptive copy and structured accommodation choices.
    **Reference:** [Six Senses Ibiza accommodation](https://www.sixsenses.com/en/hotels-resorts/europe/spain/ibiza/accommodation/)
    **Dalisara recommendation:** Validate both long prose and comparison facts, while rejecting layout imitation and generic wellness/luxury phrasing.

## 29. Phase 2 approval, boundary, and next step

Owner approval on 22 August 2026 establishes the visual identity direction, typography system, semantic palette, conceptual design tokens, photography/imagery language, grid/spacing/composition foundation, discovery/transaction language, responsive guardrails, navigation/control/icon/map visual character, motion restraint, no-heavy-atmosphere baseline, accessibility visual foundation, and performance-aware art direction recorded here.

Approval does **not** create finished page layouts, final breakpoints, production components, production CSS, production font files, production image assets, a final motion system, WebGL/video, or application implementation.

Phase 2 is complete. Phase 3 has not started. The next action is:

`PHASE 3 — STATIC COMPOSITION`

This closure task does not begin Phase 3 automatically.
