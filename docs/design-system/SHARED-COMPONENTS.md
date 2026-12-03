# Shared HTML components

The English homepage, Customers catalog, Contact, About, Blog hub, and GUIDE, LIVE, MOTION, TRANSLATE, GAME, and SYNC pages share a header, footer, and menu behavior. Other pages still use the legacy site chrome.

- **Foundation:** `assets/css/nubart.css` owns tokens and reusable `.nb-*` classes.
- **Shared shell:** `assets/css/nubart-chrome.css` and `assets/js/nubart-chrome.js` own the header, footer, menu behavior, shared landing patterns, and adapters for the existing video and Zoho widgets. Load the foundation first, the shell second, and the page's stylesheet last. Opt in with `nb-theme nb-chrome` on the body.
- **Page-specific:** Product bars, form URLs and IDs, calculator behavior, and content remain with each page. Mobile product items stay in a nested `nubart:mobile-items` slot in the header, which the sync tool preserves. Per-page active links, contact labels, and Terms destinations come from [`component-pages.json`](component-pages.json).
- **Variants and languages:** The English `hero` header overlays a photo. The `inner` header uses the same menu with a solid surface for pages that have no dark photo behind it; Customers, Contact, and About use it with the compact `.nb-inner-intro`. The shell reserves a `--nb-site-bar` offset beneath this fixed header. All blog pages retain `<header id="header" class="fixed-top header-inner-pages">`. The `blog` variant mounts the same solid inner shell inside that required landmark, without adding a second header landmark. Localized pages keep their own labels and regional links and need approval before opt-in.

## Product navigation, logos, and motion

- All six product pages use the same `.nb-product-nav` markup and chrome styles. Products set the surface and hover colors; alignment, type, CTA treatment, responsive rules, and interaction timing are shared. Use `.nb-product-nav__extra` for items already provided by the main menu on mobile and `.nb-product-nav--dense` for bars that need the extra tablet width.
- Use `.nb-hero` for a full-height opening section (`min-block-size: 100svh`), letting content grow on small screens rather than clipping it. For an existing desktop product illustration beside the copy, reuse `.nb-hero--split` (homepage, GUIDE, and SYNC). Crop fully transparent outer margins from product cutouts, preserve their alpha, and keep them unframed. A soft radial glow can separate the art from the photo without adding a visible panel. Size `.nb-hero__logo` by height so the wordmarks keep their natural proportions. Do not repeat the hero photograph farther down the page; use a distinct section image when the section needs a backdrop. Use `.nb-client-grid` for static customer logos and `.nb-wrap--narrow` for FAQ width and gutters.
- The main header’s dropdowns open on hover with a desktop mouse. Keep the trigger and panel contiguous; the user must be able to move into the panel and dismiss it with Escape. Touch and keyboard use native disclosure activation. Header and product dropdowns use the shared fade token on open and close in browsers with `::details-content`; older browsers fade in and close immediately.
- Reuse `.nb-feature-layout` when feature cards flank a product image, as on GUIDE and GAME. Use the shared SVG sprite and `.nb-card__badge` for decorative feature icons. Reuse the same glyph for the same action or concept; use `.nb-card__badge--inline` for a badge beside a heading.
- Use `.nb-pricing` and `.nb-pricing__layout` for the calculator sections. Cards are flat, bordered surfaces without hover effects, scale, or shadow. Only actual controls have hover feedback. Preserve product-specific calculator rules and print hooks.

## Page titles, accordions, and buttons

- Use Title Case for English page titles, including the document title, main heading, and corresponding shared and structured titles. Lowercase short prepositions, articles and coordinating conjunctions unless they begin or end a title or subtitle. Preserve names and acronyms as written, and use the capitalization conventions of each locale on translated pages.

- Use `accordion nb-accordion` for both simple questions and FAQ lists. The shared styles in `nubart.css` own spacing, typography, alignment, focus, and chevrons. Place all question text in `.nb-accordion__label`; an optional leading decorative icon uses `.nb-accordion__icon` and never shares the text column. Set each Bootstrap panel's `data-bs-parent` to its own group. Use the surrounding light/dark theme rather than adding page-specific accordion CSS.
- Use `.nb-button` for actions; calculator `.btn` controls use the same `--nb-button-font`. Write English action labels in Title Case in the HTML, keeping articles, short prepositions, and short conjunctions lowercase unless first or last. Keep FAQ questions and supporting button copy in sentence case. For HubSpot, GUIDE, MOTION, and GAME share `assets/js/nubart-hubspot.js` and `.nb-form-card`. Supply each form’s original portal, form ID, and optional region in the HTML. The adapter loads near the form, handles retry, and applies the shared button in same-origin iframes. Cross-origin forms keep vendor styles inside the frame. For multiple Zoho forms on one page, keep each form URL in a real link with `data-nb-zoho="Nubart PRODUCT"`. The shared chrome opens that link in the existing lightbox and labels it; there is no duplicated embed or live request until activation. Preserve `ZohoLightbox.init()` and existing triggers on single-form pages.
- Use `.nb-grid--three` with `.nb-card--media` for illustrated case studies and use cases: same image crop, title, caption, and padding. If a card has one destination, use `.nb-link.stretched-link` on its title so the image and card remain clickable without adding a second tab stop or making the surface lift. Unlinked cards are static. In a filterable catalog use `auto-fill` with the same grid minimum so a short result set does not stretch the cards. The Blog hub keeps its existing 2:1 editorial covers uncropped; tags sit in the body below the image for reliable contrast. Keep logo-only endorsements in `.nb-client-grid`; they are not case studies.
- Reuse `.nb-comparison` for responsive comparison tables. Use the focusable scrolling region and persistent row labels when the table does not fit a narrow screen. Use `.nb-comparison--neutral` when no column is the featured product or option.

## Long-form articles

Use `nubart-article.css` for the compact title and byline, images with intrinsic dimensions, summary callout, and narrow reading measure. The table of contents is inline below the opening on small screens and stays to the side on sufficiently tall desktop screens. Use native fragment links for the table of contents and citations, keep established IDs, and leave clearance for the shared headers. When the article already has a product bar, retain its destinations using the shared product navigation. Related reading uses the same media cards as the Blog hub, without duplicating focus stops.

## Required motion for all interactive elements

- Use `--nb-feedback` (the shared `--nb-fade`, 220 ms) for visible hover, press, and other visual feedback on links, buttons, form controls, and menu items. Opening and closing panels use that same fade; chevron rotation uses `--nb-disclosure` (260 ms). Use the shared easing through those tokens. Never set ad hoc durations or leave hover feedback instant in normal motion mode.
- Draw link underlines as lines and animate their length in and out, rather than toggling `text-decoration`. Keep a visible resting cue on inline content links and a native underline in forced colors. Keep keyboard focus outlines immediate.
- Fade accordion answers at their full height rather than animating height, so content length does not change the perceived speed. Transitions between hover, press, and open must not flash or resize the control. Respect `prefers-reduced-motion` through the tokens instead of overriding timings locally. Report vendor controls that cannot be themed from the host page.
- In the browser, check hover enter and leave, press, open/close, keyboard focus, and reduced motion. Confirm visible progress mid-transition, not just a nonzero computed duration. Compare equivalent components across all reference pages in scope.

## Edit or check the two shared blocks

The English markup lives in [`partials/en/header.html.inc`](partials/en/header.html.inc) and [`partials/en/footer.html.inc`](partials/en/footer.html.inc). It is rendered into the `nubart:header:start/end` and `nubart:footer:start/end` comments in each listed page. Site-relative links in partials use `{{root}}`, resolved relative to the target page. Keep product navigation, editorial copy, metadata, and page-specific scripts outside the blocks.

From the repo root:

```sh
python3 .claude/scripts/sync-design-components.py --check
python3 .claude/scripts/sync-design-components.py --write index.html audio-guides/index.html digital-tour-guide-app/index.html audio-commentary-system/index.html ai-simultaneous-interpretation/index.html audio-guides/ar-game-quiz.html sync/index.html portfolio/index.html contact.html about.html x-blog/index.html audio-guides/qr-code-audio-guides-without-headphones.html
```

`--check` reports drift without writing. `--write` requires explicit allowlisted HTML paths and only replaces markup inside the named blocks; it keeps the mobile product slot as authored. Missing, duplicate, and malformed markers are errors. Review the diff after syncing, even for a small link change. For a page not listed in the manifest, do not add markers or run sync until that rollout has been reviewed.

The generated HTML is checked in. There is no deployment build step and no browser fetch for the shared markup. Before a handoff, test the mobile menu, disclosure keyboard behavior, footer links and cookie preferences, and product-specific form and calculator controls. The maintainer can apply the blocks manually using `APPLY.md`; she does not need the script to publish.
