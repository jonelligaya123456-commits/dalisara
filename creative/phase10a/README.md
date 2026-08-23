# Phase 10A isolated creative harness

This static HTML/CSS/browser-JavaScript harness exists only to produce local
creative-direction evidence. It is not imported by the Next.js application and
does not change the production runtime, package manifest, lockfile, fonts, or
public assets.

The frame entry point accepts `territory`, `surface`, `mode`, `variant`, and
`state` query parameters. The board entry point assembles the rendered local
evidence. `scripts/phase10a-render.mjs` captures the required raw frames and
review boards into the ignored `artifacts/phase10a-creative-reset/` directory.
