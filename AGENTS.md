# Project Instructions

## Required reading before project work

Before planning, researching, selecting technology, designing, creating or editing code, installing dependencies, generating content, or changing any project file:

1. Read `docs/RESORT_PROJECT_CONSTITUTION.md` completely.
2. When they exist, also read:
   - `docs/APPROVED_DECISIONS.md`
   - `docs/IMPLEMENTATION_PROGRESS.md`
   - `README.md`

If a required project instruction file is missing or unreadable, stop and report the problem. Do not continue coding or claim that the file was loaded.

## Authority and implementation phases

- Treat `docs/RESORT_PROJECT_CONSTITUTION.md` as the project's primary design, product, accessibility, responsive, performance, interaction, and engineering framework.
- Treat the constitution as a decision framework, not a checklist. Do not implement every feature, technology, animation, or visual technique it mentions.
- Follow the constitution's implementation phases in order:
  1. Product foundation
  2. Visual foundation
  3. Static composition
  4. Responsive art direction
  5. Functional architecture
  6. Motion and interaction polish
  7. Optional atmosphere
  8. QA and optimization
- Do not jump into frameworks, components, animations, WebGL, atmospheric effects, or implementation before the necessary product, brand, content, and architecture decisions are established.

## Priorities and restraint

Prioritize, in this order:

1. Correct behavior
2. Usability
3. Accessibility
4. Responsive quality
5. Content clarity
6. Performance
7. Reliability
8. Maintainability
9. Visual sophistication
10. Optional effects

Use the smallest complete implementation that achieves the approved quality. Avoid unnecessary dependencies, abstractions, visual effects, generic luxury patterns, copied compositions, template-like layouts, and technology accumulation.

Keep essential content and functionality usable without animation and, wherever practical, without JavaScript. When relevant, account for keyboard access, assistive technology, reduced motion, mobile interaction, loading, empty, error, offline, retry, validation, and success states.

## Integrity and preservation

- Preserve approved decisions, existing user-authored work, and unrelated user changes.
- Never silently invent project requirements, business facts, resort facts, availability, pricing, policies, testimonials, awards, credentials, performance claims, legal claims, or production integrations.
- Before editing, inspect the repository, current Git status, existing architecture, instructions, components, design tokens, dependencies, tests, and user changes.

## Verification

Run the strongest relevant checks available before declaring work complete. Never claim that a test, accessibility check, browser inspection, performance check, build, or rendered review passed unless it actually ran successfully or was directly inspected.

## Explicit-authorization gates

Stop before:

- committing, pushing, or opening a pull request;
- deployment or publication;
- creating paid services;
- enabling tracking or data collection;
- adding a vendor that processes visitor information;
- changing DNS or production infrastructure;
- publishing legal or commercial claims; or
- performing an irreversible operation.

Proceed with any of these only when the user explicitly authorizes it.

## Conflicts

If a new request appears to conflict with the constitution or an approved decision:

1. Identify the conflict.
2. Explain its practical effect.
3. Determine whether the newest instruction clearly and intentionally overrides the earlier rule.
4. Ask only when the conflict materially affects branding, scope, architecture, privacy, cost, claims, or a hard-to-reverse decision.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
