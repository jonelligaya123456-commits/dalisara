# Phase 10B Dependency / License / Purpose Matrix

Status: PRE-INSTALLATION GATE COMPLETE  
Date: 2026-08-23

## DECISION

No new package is installed for Phase 10B. The advanced Home experiment uses project-authored TypeScript, the browser's native WebGL 2 API, and a small project-authored GLSL program. The existing dependency manifest and lockfile remain unchanged.

| Package / platform | Current version | Official source | License | Portfolio / commercial-use compatibility | Exact purpose | Exact route / experiment | Why current/native tools are insufficient | Initial or deferred | Expected disposition |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| New npm package | None | Not applicable | Not applicable | Not applicable | No package introduced | None | Native DOM/SVG/CSS and WebGL 2 cover the controlled bakeoff | Not applicable | Not applicable |
| WebGL 2 browser API + project-authored GLSL | Browser implementation | Khronos WebGL specification / browser platform | Web platform API; project source remains part of this repository | Compatible; no third-party runtime or copied shader source | Test intermediate image-plane depth, occlusion, and threshold masking | `/__phase10b/home`, Engine B only | DOM/SVG/CSS cannot sample and transform image textures per fragment for the stated hypothesis | Deferred, capability-gated client enhancement | KEEP IF SELECTED; otherwise remove Engine B source before Phase 10C |

## CONTAINMENT

- Engine B is dynamically imported only after the Home prototype selects it.
- Stays, Experiences, Shore Pavilion, production discovery routes, and transaction routes do not import the renderer.
- No package may be retained or reused merely because this experiment exists.
- If Engine B loses, its project-authored source is classified LAB ONLY and scheduled for removal before Phase 10C.

