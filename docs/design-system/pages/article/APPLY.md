# English Article Pilot – design notes for the eventual site handoff

Apply to the maintainer’s current `audio-guides/qr-code-audio-guides-without-headphones.html` only. Keep editorial copy, images and alt text, author, citations, source numbering, anchor IDs, related destinations, canonical, hreflang, analytics, and Article, FAQ, and BreadcrumbList data. Preserve `datePublished`, `isPartOf`, and the translation references; only the reference Article’s `dateModified` changed. Do not roll out the design to other articles or languages without review.

- Reuse the same solid blog shell as the English hub and keep `<header id="header" class="fixed-top header-inner-pages">`. Retain the GUIDE product menu and existing quote form using its exact Zoho URL, the shared dialog, and a real fallback link. Keep the Huggins pitch demo request as the existing `mailto:` link rather than adding or simulating a listening test.
- Install `assets/css/nubart-article.css` after the shared CSS. Use the shared byline, reading layout, static summary, and native chapter/citation links. The table of contents is inline on small screens and sticky beside the article only on wide, tall viewports. Keep the browser’s native fragment navigation so the article remains usable without JavaScript. The `x-blog/` shell stylesheet update moves shared blog-header positioning into chrome without changing the hub's content or behavior.
- Reuse the focusable `.nb-comparison` region and sticky row labels. The neutral modifier keeps all options visually equal. Do not duplicate a second mobile table or change its data. Keep the existing body figures and related links, with lazy loading below the fold and intrinsic image dimensions.

## Verification

Local Chromium checks covered nine viewport widths, all nine contents links, direct fragment URLs, citation links, a keyboard-scrollable mobile table, sticky row labels, axe on desktop and mobile, 69 local targets or assets, and the existing quote dialog with mocked navigation only. Initial transfer in a fresh 390 px context with third-party traffic blocked was 1,450 KiB before and 373 KiB after, including HTML. This is not a production speed benchmark.
