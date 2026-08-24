# Dalisara Unified Visual Constitution

This document defines the authoritative visual system for Dalisara Resort. It SUPERSEDES conflicting earlier experimental visual directions (including raw Phase 10A styleframes and Phase 9 patterns) while preserving compatible foundational principles.

## Core Experience Model (Dalisara Product Progression)

The user journey follows this progression:
**ORIENTATION → ATMOSPHERE → EVALUATION → SELECTION → BOOKING → COMPLETION**

Four approved expressive modes support this journey:

### T4 - The Living Plan (Role: ORIENT)
**Question:** Where am I?
**Primary responsibilities:** Fictional property geography, place relationships, inland-to-coast movement, location, relative orientation, accommodation context.

### T1 - The Resort Reveals Itself (Role: IMMERSE)
**Question:** What does this place feel like?
**Primary responsibilities:** Environmental depth, architecture, threshold, shade, foreground / midground / background, coast, horizon, spatial release.

### T2 - A Day at Dalisara (Role: RHYTHM)
**Question:** What does time here feel like?
**Primary responsibilities:** Changing light, hospitality rhythm, day progression, experiences, dining, wellness, environmental conditions.

### T3 - Land / Architecture / Water (Role: RELATE)
**Question:** How are places meaningfully different?
**Primary responsibilities:** Comparison, environmental relationships, land / architecture / water, accommodation differentiation, evaluation support.

## Mode Combination Rule
**ONE PRIMARY EXPRESSIVE MODE**
**+**
**AT MOST ONE SUPPORTING MODE**

Do not combine all four modes on one route. Utility and transaction routes may intentionally use **NO PRIMARY EXPRESSIVE MODE** and inherit only the shared Dalisara system.

## AUTHORITATIVE IMPLEMENTATION SOURCES

The owner-approved Phase 10B visual decisions are authoritative. The entire Phase 10B implementation is NOT blanket production authority; it is evidence of approved visual decisions. Only values, behaviors, and relationships explicitly enumerated here become frozen Phase 10D production requirements. Incidental prototype implementation details remain non-authoritative.

### A. DESIGN TOKENS
| Category | Repo-Relative Path | Stable Identifier | Authority Status | Normalization |
|---|---|---|---|---|
| Typography Families | `app/layout.tsx` | `newsreader`, `manrope` | PRODUCTION AUTHORITY | N/A |
| Color (Shell/Limestone/Deep/Paper) | `app/globals.css` | `:root` custom properties | PRODUCTION AUTHORITY | May be normalized |
| Spacing / Grid | `app/globals.css` | `--space-*`, `--page-gutter` | PRODUCTION AUTHORITY | May be normalized |
| Content / Container Widths | `app/globals.css` | `--width-*` | PRODUCTION AUTHORITY | May be normalized |
| Radii / Borders | `app/globals.css` | `--radius-*`, `--border-strong` | PRODUCTION AUTHORITY | May be normalized |
| Focus / Semantic States | `app/globals.css` | `--focus-ink`, `--success` | PRODUCTION AUTHORITY | May be normalized |

### B. COMPONENT / INTERFACE CONTRACTS
| Category | Repo-Relative Path | Stable Identifier | Authority Status | Normalization |
|---|---|---|---|---|
| Navigation Semantics | `components/SiteShell.tsx` | `<SiteShell>` | PRODUCTION AUTHORITY | Wave 1 Reconcile |
| Lab/Review Nav (Phase 10B) | `components/phase10b/Phase10BNav.tsx` | N/A | PROTOTYPE EVIDENCE ONLY | Do not propagate |
| Primary / Secondary Actions | `components/Primitives.tsx` | N/A | APPROVED VISUAL REFERENCE | Normalization required |
| Focus / Interaction Behavior | `app/globals.css` | `:focus-visible` | PRODUCTION AUTHORITY | N/A |

### C. CONTENT / DOMAIN AUTHORITY
| Category | Repo-Relative Path | Stable Identifier | Authority Status | Normalization |
|---|---|---|---|---|
| Accommodation / Rates | `docs/APPROVED_DECISIONS.md` | Canon | PRODUCTION AUTHORITY | N/A |
| Performance Budgets | `docs/RESORT_PROJECT_CONSTITUTION.md` | Performance | PRODUCTION AUTHORITY | N/A |
| Accessibility Rules | `docs/RESORT_PROJECT_CONSTITUTION.md` | Accessibility | PRODUCTION AUTHORITY | N/A |

## Token Promotion & Normalization Rule
Before promoting any Phase 10B value into shared production authority, it is classified as:
- **GLOBAL SHARED TOKEN:** Belongs in the common production token layer (e.g., standard spacing, core palette).
- **ROUTE-SPECIFIC TOKEN:** Remains governed by its specific route/mode.
- **PROTOTYPE-ONLY VALUE:** Must not propagate.
Do not promote a Home-specific WebGL value, dimension, or composition offset into the global system merely because the Home prototype was approved.

**PHASE 10D MAY NORMALIZE APPROVED VALUES INTO CANONICAL PRODUCTION TOKEN LAYERS.**
Normalization MAY relocate, deduplicate, rename coherently, or centralize repeated values.
Normalization MAY NOT change rendered visual meaning, responsive behavior, focus behavior, interaction behavior, route identity, or reinterpret an approved composition. If normalization changes visible output, it is a DESIGN CHANGE requiring owner review.

## Typography Authority
PHASE 10B OWNER EVIDENCE IS THE VISUAL AUTHORITY FOR THE APPROVED TYPE SYSTEM.

- **NEWSREADER:** FROZEN PHASE 10D DISPLAY / EDITORIAL FAMILY
- **MANROPE:** FROZEN PHASE 10D BODY / UI / FUNCTIONAL FAMILY

**Exact Font Authority:**
- Source Path: `app/layout.tsx`
- Files: `app/fonts/newsreader-latin.woff2`, `app/fonts/manrope-latin.woff2`
- Actual Weights Available: Newsreader (400, 500), Manrope (400, 600)
Do not invent missing weights. Do not load new weights without explicit owner authorization.

**Production Roles:**
- **HOME:** Typography establishes orientation, yields to environment.
- **STAYS:** Functional sans leads evaluation.
- **EXPERIENCES:** Typography participates in temporal structure.
- **ACCOMMODATION IMMERSION:** Typography is quiet relative to architecture.
- **TRANSACTION:** Functional hierarchy dominates.

**Prohibited:** Repeated giant-serif hero formula; repeated "tiny label + giant sans headline + paragraph + rule" template.

## Color / Material Token Authority
**Source Path:** `app/globals.css`
**Status:** GLOBAL SHARED TOKENS (Owner-approved Phase 10B decisions win visually over older tokens for Phase 10D propagation).
- **Shell:** `--shell`
- **Limestone:** `--limestone`
- **Paper:** `--paper`
- **Deep moss / deep green:** `--deep`
- **Supporting green:** `--secondary`
- **Secondary text:** `--secondary`
- **Muted text:** `--muted`
- **Sea-glass / coastal blue-green:** `--link` (contextual)
- **Clay / warm accent:** (Reference `components/phase10b/Phase10BShell.module.css` for local prototype accents if not globally promoted)
- **Action / Action hover:** `--action`, `--action-hover`
- **Selected:** `--selected-bg`, `--selected-ink`
- **Border / Divider:** `--border-strong`, `--divider-soft`
- **Focus:** `--focus-ink`, `--focus-halo`
- **Semantic:** `--success`, `--warning`, `--error`, `--info`

Routes may vary palette proportion, but may NOT invent unrelated color identities. Approximate substitutes are prohibited.

## Navigation & Interface Contract
The Phase 10B lab shell (`components/phase10b/Phase10BShell.tsx`, `Phase10BNav.tsx`), prototype route links, testing labels, and engine controls are **PROTOTYPE EVIDENCE ONLY** and must not be copied into production.

**NAVIGATION SEMANTIC CONTRACT (Authoritative Source: `components/SiteShell.tsx`):**
Globally authoritative behaviors include discoverability, logical structure, keyboard/focus behavior, accessible booking actions, and transition principles.
**PHASE 10D WAVE 1 MUST RECONCILE THE EXISTING PRODUCTION NAVIGATION WITH THE APPROVED NAVIGATION SEMANTIC AND VISUAL CONTRACT.**

**SHARED ACTION / FOCUS CONTRACT:**
- **Primary / Secondary / Text Link Actions:** Defined as APPROVED VISUAL REFERENCES to be normalized in Phase 10D.
- **Focus/Hover/Active/Selected:** Governed by `app/globals.css` (`:focus-visible`, `:hover` tokens) as PRODUCTION AUTHORITY.

## T4 Geography Constitution
### INTERNAL T4
Fictional Dalisara property orientation (Arrival Grove, Social Heart, Shore Line, etc.). **DESIGNED FICTIONAL ORIENTATION, not a TECHNICAL SURVEY.**
**Must NOT imply:** Real coordinates, cadastral accuracy, surveyed dimensions, legal setbacks, or actual property ownership.

### REGIONAL T4
Verified real-world destination context (Getting Here).
**REGIONAL T4 SOURCE RULE:** Every real regional geography claim must come from verified real-world information.
**Must NOT:** Interpolate a plausible Dalisara coordinate, place a fake Dalisara business pin, or imply the resort exists at a real surveyed location. Never fabricate a coordinate.

## Three Shared Experience Grammars
**A. COASTAL DATUM:** Semantic motif (horizon, boundary, progression).
**B. APERTURE:** Threshold (portal, eave, frame). Do not use identical geometry everywhere.
**C. RELEASE:** COMPRESSION → THRESHOLD → RELEASE.

## Photography / Media Constitution
Photography functions as orientation, scale, and environmental proof. Requires deliberate crop selection, strong provenance, and clear alt-text intent. Avoid making every route full-bleed.

## Mobile Art Direction Constitution
Mobile is NOT a compressed desktop layout. Independent composition is mandatory (intentional image crops, recomposed typography, touch controls). Do NOT turn complex desktop modes into generic mobile cards.

## Motion Constitution
1. **PRIMARY:** Feedback and orientation.
2. **SECONDARY:** Storytelling and hierarchy.
3. **TERTIARY:** Atmosphere and delight.
Motion must NOT delay content access, force slow scrolling, or hijack scroll.

## Home Engine B Technology Constitution
**Engine B (native WebGL 2) is the APPROVED PROGRESSIVE ENHANCEMENT FOR HOME ONLY.**
- Engine A (DOM/SVG/CSS) remains the REQUIRED semantic baseline/fallback.
- Content/navigation never depend on Canvas.
- WebGL is isolated, degrades under reduced motion.
*WebGL is NOT globally authorized for other routes.*

## Accessibility Governance
**AUTHORITATIVE SOURCE:** `docs/RESORT_PROJECT_CONSTITUTION.md`
**WCAG 2.2 AA TARGET** (conformance is not automatically complete).
Required validation:
- semantic DOM, logical reading order, logical focus order
- keyboard operation, visible focus, no keyboard traps
- meaningful target sizing, no color-only meaning
- no essential hover-only or drag-only interaction
- touch and coarse pointer support
- zoom/reflow, text-spacing override support
- forced-colors/high-contrast sanity, reduced motion
- accessible forms, explicit labels, accessible errors
- focus continuity through transformations
- semantic linear alternative for T4
- essential facts, actions, and navigation strictly outside Canvas/WebGL

## Performance Governance
**AUTHORITATIVE PERFORMANCE BUDGET SOURCE:** `docs/RESORT_PROJECT_CONSTITUTION.md`
**PHASE 10C DOES NOT REDEFINE OR WEAKEN PRODUCTION PERFORMANCE BUDGETS.** Phase 10D must follow the authoritative technical source.
- no silent budget weakening
- static-first / Server Components by default
- narrow Client Components, route-scoped advanced runtimes
- no discovery runtime leakage into booking
- WebGL outside initial critical path where avoidable
- deliberate media loading
- approved third-party JS policy
- cold-cache repeatable production-build measurements
- synthetic metrics are not field metrics; TBT is not INP

**Engine B Measurement Rule:**
Engine B must be measured in Wave 1 against the Engine A baseline and current production baseline where applicable. If Engine B exceeds approved budgets: STOP FOR OWNER REVIEW. Do not weaken budgets.

## Discovery vs Transaction Constitution
- **DISCOVERY MAY BE:** Cinematic, spatial, immersive.
- **TRANSACTION MUST BECOME:** Calmer, clearer, denser, highly predictable.

## Prototype vs Production Rule
Prototypes are design evidence, not copy-paste templates. PROPAGATE experience principles, not raw lab UI.

## Anti-Repetition Constitution
**REUSE IMPLEMENTATION LOGIC. DO NOT REUSE SAMENESS.**
Audit repeated use of templates to avoid copy-paste monotony.
