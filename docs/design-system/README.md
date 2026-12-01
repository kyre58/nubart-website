# Nubart design system workflow

This fork is where we develop and test design changes. Nubart applies the approved changes to the original repository. Do not send pull requests or deploy to the original site. No handoff has been sent yet.

## Work in small batches

1. Sync with `upstream/master` and record the upstream commit used for the batch. `upstream` is `nubart/nubart.github.io`; `origin` is `kyre58/nubart-website`.
2. Pick a few English reference pages. Make scoped layout and markup changes, keeping editorial copy, existing destinations, meta tags, JSON-LD (including dates), canonical and hreflang out of the handoff diff. Flag proposed copy or metadata changes for the maintainer rather than bundling them. Don't edit translations as part of a design batch.
3. Opt in page by page. Add reusable tokens and primitives to [`nubart.css`](../../assets/css/nubart.css) under `.nb-theme`. Keep page composition and specific compatibility rules in that page's CSS, such as [`nubart-translate-pilot.css`](../../assets/css/nubart-translate-pilot.css). Leave shared legacy files alone; unlink a legacy dependency only on a tested page when nothing there still needs it.
4. Test desktop, tablet and mobile; check keyboard focus and reduced motion. Exercise menus, forms (without submitting test leads), calculators, and page links. Store visual checks outside the repo. Record useful performance results with the test setup, separately from the handoff instructions.
5. When ready to hand off, compare against the latest upstream again. Bundle only explicitly listed files, with reference HTML and an apply note based on the [handoff template](HANDOFF-TEMPLATE.md). The maintainer should apply the design to her current HTML, not replace a page that may have changed since the reference was made.

## Current reference: English TRANSLATE

- Page: [`ai-simultaneous-interpretation/`](../../ai-simultaneous-interpretation/). Reusable pieces include `.nb-wrap` (page gutters), `.nb-section` and `.nb-section-intro` (rhythm and headings), `.nb-grid` and `.nb-card` (layout and surfaces), and `.nb-button` and `.nb-link` (actions and states).
- Along with the two CSS files, the page uses `assets/js/translate-pilot.js`, `assets/img/icons/nubart-icons.svg`, and derivatives in `assets/img/translate/pilot/`. Keep existing Bootstrap, calculator, and lightbox resources that the pilot still uses.
- Before sending this page, retain upstream copy and schema rather than copying the pilot head or all its text. Omit the optional local quote-panel scroll tweak to `assets/js/translate-calculator.js` and its `data-calc-instant-scroll` hook unless approved. Retest with the upstream calculator script.
- [Performance results](../design-pilot/README.md).

## Cloudflare Git preview (fork only)

Create a separate Git-integrated Pages project connected to `kyre58/nubart-website`. If the existing demo project was created using Direct Upload, it cannot be converted to Git integration. Use no framework preset, leave the build command empty, and use `.` as the output directory. Deploy the fork branch that contains the review changes, not Nubart's repo or production domain.

The root `_headers` file adds `X-Robots-Tag: noindex, nofollow` to this preview. Do not include it in a handoff or deploy it to Nubart production. Noindex does not make a public URL private or disable analytics. A direct build of the fork keeps production analytics and live third-party forms in the page code; for a shared demo where production metrics must stay untouched, use an isolated preview configuration before sharing. The old Direct Upload demo folder is not the source for handoff files.
