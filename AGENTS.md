# Nubart agent instructions

Read and follow [`CLAUDE.md`](CLAUDE.md) for project guidance.

**Motion is required for every interactive UI element you add or change.** Use shared duration and easing tokens from `assets/css/nubart.css` rather than local timings. The same interaction must have the same speed across components and pages: no instant hover feedback in normal motion mode. Verify enter and leave, pressed/open states, keyboard focus, and reduced motion in the browser. See [`docs/design-system/SHARED-COMPONENTS.md`](docs/design-system/SHARED-COMPONENTS.md) for the motion rules and exceptions.
