# Phase 10C Production Propagation Plan

This document defines the safest Phase 10D order for propagating the Phase 10B unified experience system into production routes.

## PRODUCTION PROPAGATION RULES
Phase 10D must follow: **DESIGN FIRST → IMPLEMENT → VALIDATE → OWNER REVIEW → PROPAGATE NEXT WAVE**
- Do not propagate the full site in one uncontrolled rewrite.
- Do not convert all Phase 10B components directly into shared production components before route needs are proven.
- Abstract only after stable repetition is demonstrated.
- Do not sacrifice route differentiation for component reuse.

## WAVE EXECUTION HARD STOPS
**EACH PHASE 10D WAVE IS A SEPARATE OWNER-AUTHORIZED EXECUTION UNIT.**
A prompt authorizing Wave N authorizes ONLY Wave N. Even when tests pass, no blocker exists, time/usage remains, and the agent recommends continuing, the agent MUST STOP. Wave N+1 requires a new explicit owner instruction after reviewing Wave N evidence.
Automated test success alone does not authorize another wave. Agent self-evaluation does not authorize another wave.

## GLOBAL PRODUCT-TRUTH NON-REGRESSION GATE
**PHASE 10D IS VISUAL-SYSTEM PROPAGATION.**
Unless a wave includes a separately owner-approved product/content correction, Phase 10D is NOT authorized to change:
- accommodation inventory/canon, rates, occupancy/capacity, bedding
- accessibility facts, rate-plan rules, minimum stays
- transfers, add-ons, dining facts, wellness facts, experience facts, destination/access facts
- booking calculations, privacy boundaries, fictional-project disclosures, simulated booking truth

If current production content appears inconsistent with approved canon: **RECORD THE DISCREPANCY.** Do NOT silently correct business/product truth inside a visual-propagation wave unless separately owner-authorized.

## LOCAL OWNER EVIDENCE
Any Vercel preview, external preview, production deployment, or remote publication requires separate explicit owner authorization. All wave evidence should use:
- desktop evidence, mobile evidence, interaction recording where relevant
- accessibility results, performance measurements
- production-vs-approved-reference comparison where useful

---

## WAVE 1 - SIGNATURE DISCOVERY
**Scope:** Home, Stays, Experiences, Shore Pavilion
**Purpose:** Translate already-approved prototypes into real production routes first. These are the strongest evidence routes.
**Prerequisites:** Phase 10B checkpoint and Phase 10C constitution approval.
**Visual Gate:** Must match approved prototype experience, governed by the Constitution.
**Functional Gate:** AUTHORITATIVE CONTENT / DOMAIN DATA MUST RENDER CORRECTLY. LINKS AND INTERACTIONS WITHIN CHANGED SCOPE MUST FUNCTION CORRECTLY. DO NOT INTRODUCE CLIENT HYDRATION MERELY TO SATISFY THIS GATE. Preserve static-first architecture.
**Accessibility Gate:** WCAG 2.2 AA target validation appropriate to the changed scope, including required automated and manual checks. No known blocking accessibility defect may remain within the changed scope. Automated test success alone is not a conformance claim.
**Performance Gate:** ENGINE B MUST REMAIN WITHIN APPROVED PRODUCTION PERFORMANCE BUDGETS AND CORE WEB VITALS TARGETS. MEASURE AND RECORD ITS DELTA AGAINST: Engine A baseline where applicable, current production baseline where applicable. Any approved-budget failure requires owner review.
**Owner Review Evidence:** LOCAL PRODUCTION-BUILD OWNER REVIEW with desktop/mobile evidence.
**Hard Stop:** OWNER PHASE 10D WAVE 1 REVIEW (Do not begin Wave 2).

## WAVE 2 - ACCOMMODATION FAMILY
**Scope:** Grove Pavilion, Pool Villa, Family Pool Villa, Dalisara House
**Purpose:** Extend T1/T3/T4 logic without creating duplicate accommodation templates.
**Prerequisites:** Successful Wave 1 completion.
**Visual Gate:** Route differentiation achieved (each route follows unique question, fulfills responsibility, satisfies proof requirement).
**Functional Gate:** Authoritative accommodation content/domain data displays correctly. No CMS invention or duplicate content source.
**Accessibility Gate:** WCAG 2.2 AA target validation appropriate to the changed scope, including required automated and manual checks. No known blocking accessibility defect may remain within the changed scope. Automated test success alone is not a conformance claim.
**Performance Gate:** Within authoritative production performance budgets.
**Owner Review Evidence:** LOCAL PRODUCTION-BUILD OWNER REVIEW with route-by-route owner comparison evidence.
**Hard Stop:** OWNER PHASE 10D WAVE 2 REVIEW (Do not begin Wave 3).

## WAVE 3 - PLACE / HOSPITALITY
**Scope:** Our Place, Destination, Dining, Wellness, Getting Here
**Purpose:** Apply mode system according to content rather than copying Wave 1 layouts.
**Prerequisites:** Successful Wave 2 completion.
**Visual Gate:** Content dictates layout. No Wave 1 layout copying. Getting Here separates verified regional geography from fictional resort geography with no fake Dalisara map pin.
**Functional Gate:** Static/dynamic authoritative data works.
**Accessibility Gate:** WCAG 2.2 AA target validation appropriate to the changed scope, including required automated and manual checks. No known blocking accessibility defect may remain within the changed scope. Automated test success alone is not a conformance claim.
**Performance Gate:** Within authoritative production performance budgets.
**Owner Review Evidence:** LOCAL PRODUCTION-BUILD OWNER REVIEW.
**Hard Stop:** OWNER PHASE 10D WAVE 3 REVIEW (Do not begin Wave 4).

## WAVE 4 - UTILITY RECONCILIATION
**Scope:** Accessibility, FAQ, Policies, Contact, Privacy, Project Note
**Purpose:** Bring shared DNA into low-expression routes without visual overload.
**Prerequisites:** Successful Wave 3 completion.
**Visual Gate:** Utility baseline. No unnecessary spectacle. Clean typography.
**Functional Gate (Contact Truth Boundary):** CONTACT must remain NON-DELIVERING. No real hotel enquiry transmission, no new external form service, no accidental guest-data transmission, no durable storage introduced. Must include fictional-project disclosure at the consequential boundary. UI may feel realistically operational, but the underlying action must not imply a real hotel received a message.
**Accessibility Gate:** WCAG 2.2 AA target validation appropriate to the changed scope, including required automated and manual checks. No known blocking accessibility defect may remain within the changed scope. Automated test success alone is not a conformance claim.
**Performance Gate:** Within authoritative production performance budgets (very fast load times).
**Owner Review Evidence:** LOCAL PRODUCTION-BUILD OWNER REVIEW (direct code inspection and visual staging).
**Hard Stop:** OWNER PHASE 10D WAVE 4 REVIEW (Do not begin Wave 5).

## WAVE 5 - BOOKING VISUAL RECONCILIATION
**Scope:** Availability, selection, configuration, Guest Details, Review, Confirmation
**Purpose:** Preserve existing booking correctness while visually reconciling it with the new brand system.
**Prerequisites:** Successful Wave 4 completion.
**Visual Gate:** Transaction baseline. High clarity, predictable form controls.
**Functional Gate (Booking Simulation Non-Regression):** DO NOT rebuild the booking domain. Explicitly preserve or explicitly inherit from the global gate: deterministic fictional availability, canonical pricing, occupancy/capacity, minimum-stay rules, rate-plan rules, transfers/add-ons. No real reservation, no real payment, no delivered hotel enquiry. No unauthorized durable guest-data storage, no unauthorized guest-data transmission. Required fictional disclosure at consequential boundaries. Demonstrably fictional confirmation/reference. Current restart/clear behavior where required. Visual reconciliation may change presentation but must not change product truth. Complete booking E2E regression remains required.
**Accessibility Gate:** WCAG 2.2 AA target validation appropriate to the changed scope, including required automated and manual checks. No known blocking accessibility defect may remain within the changed scope. Automated test success alone is not a conformance claim.
**Performance Gate:** Within authoritative production performance budgets.
**Owner Review Evidence:** LOCAL PRODUCTION-BUILD OWNER REVIEW (end-to-end booking flow recording).
**Hard Stop:** OWNER PHASE 10D WAVE 5 REVIEW
