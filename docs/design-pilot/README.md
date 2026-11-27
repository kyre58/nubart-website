# Nubart TRANSLATE design pilot

**Scope:** English [TRANSLATE landing page](../../ai-simultaneous-interpretation/) only, compared with `02cb1500`. The auditorium photography, teal brand, red product bar, section order, pricing, and product copy still define the page. No translations or shared vendor files changed.

## Before and after

| View | Before | After |
| --- | --- | --- |
| Desktop · hero | [1440 × 1000](screenshots/before-desktop.webp) | [1440 × 1000](screenshots/after-desktop.webp) |
| Mobile · hero | [390 × 844](screenshots/before-mobile.webp) | [390 × 844](screenshots/after-mobile.webp) |
| Desktop · how it works | [Before](screenshots/before-desktop-detail.webp) | [After](screenshots/after-desktop-detail.webp) |
| Mobile · feature comparison | [Before](screenshots/before-mobile-detail.webp) | [After](screenshots/after-mobile-detail.webp) |

Detail views: [desktop menu](screenshots/after-nav-desktop.webp) · [customer logos (desktop)](screenshots/after-logos.webp) · [customer logos (mobile)](screenshots/after-logos-mobile.webp) · [preparation panels](screenshots/after-preparation.webp) · [expanded mobile FAQ](screenshots/after-faq.webp).

## Performance

Median of three cold mobile runs per version: Lighthouse 13.6.0, Chromium 155, simulated mobile throttling, same uncompressed local HTTP server and URL. These are lab results, not production timings or field Core Web Vitals.

| Metric | Before | After |
| --- | ---: | ---: |
| Performance score | 54 | 72 |
| Largest Contentful Paint | 14.14 s | 5.64 s |
| First Contentful Paint | 4.06 s | 3.46 s |
| Total Blocking Time | 408 ms | 3 ms |
| Cumulative Layout Shift | <0.001 | 0.004 |
| Initial transfer | 2.70 MiB | 0.85 MiB |
| Requests | 59 | 33 |

Transfer fell **68%**, and lab LCP fell **60%**. The original LCP element was the animated heading; the new one is the hero image. ImageMagick produced responsive WebP variants from the existing images: the mobile test loaded a **38 KiB** hero instead of the **214 KiB** source. Below-fold media now uses native lazy loading, and the optically sized customer logos share a static grid instead of a carousel. Open Sans is the only text family requested during the test (three WOFF2 weights). A local SVG subset replaces the icon font and its stylesheet. The pilot also stops loading AOS, Swiper, Isotope, and lazysizes.

## Review notes

- [Foundation CSS](../../assets/css/nubart.css) defines the type, color, spacing, radius, focus, and motion tokens and the reusable layout, card, link, and button styles. [Pilot CSS](../../assets/css/nubart-translate-pilot.css) owns page composition and maps Bootstrap and the host-page widgets onto the same motion tokens. Reduced motion zeroes those durations; content inside third-party iframes is controlled by its provider. No build step was added.
- Verified in Chromium from **320 to 1440 px**: keyboard navigation, desktop/mobile menus, comparison table scrolling, logo grid, FAQ, calculator (including estimate/print), cookie preferences, and trial/video lightbox opening and closing. The calculator panels don't move on hover, the preparation note aligns with the three cards, and all 21 expanded mobile FAQ answers passed automated contrast checks. No live form was submitted. All 28 local link destinations returned successfully. Structural HTML checks passed. The default desktop axe-core scan went from **five flagged rules to zero**; this is not a full accessibility certification.
- Canonical, hreflang, title, description, and structured-data claims are unchanged. The English JSON-LD `dateModified` was updated.
- **Next step:** review the pilot before expanding it. Bootstrap and Dewi still support the page’s legacy sections; remove those dependencies one component at a time. Render-blocking legacy CSS is the next thing to measure. The local LCP still leaves room to improve; retest on the deployed page before drawing production conclusions.

Local preview from the repository root: `python3 -m http.server 8732 --bind 127.0.0.1`, then open `http://127.0.0.1:8732/ai-simultaneous-interpretation/`.
