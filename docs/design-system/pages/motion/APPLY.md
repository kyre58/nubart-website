# English Nubart MOTION — design notes for the eventual site handoff

Historical design notes for `audio-commentary-system/index.html`; its Bootstrap/Dewi asset exit is already complete. Preserve current content, head tags, JSON-LD, analytics, and translations. Do not re-add Bootstrap/Dewi assets.

- Reuse the shared English chrome, full-viewport hero, SVG sprite, feature badges, flat illustrated cards, heading-preserving `.nb-accordion--controlled` FAQ, numbered steps, and responsive comparison table. The page no longer loads Bootstrap CSS/JS or Dewi assets. The two highlighted comparison columns represent the two vehicle options; the table remains available on phones.
- Keep the current product distinction: prerecorded multilingual audio with route-based triggering versus live AI translation for an onboard guide. Keep all anchor IDs, pricing terms, the customer case-study destination, and both triggers for the existing Gumlet video.
- Keep the original HubSpot portal `2430134`, form `25ec368f-ebeb-4d8f-a1c0-fe2f220220cc`, and `#form-container`. Use the shared `assets/js/nubart-hubspot.js` adapter rather than an inline duplicate. Keep cookie consent and analytics wiring intact. Do not submit a lead during verification.
- Compare layouts and interaction states against GUIDE, LIVE, and TRANSLATE at the same viewport sizes. Check keyboard/mobile navigation, FAQ, horizontal table scrolling, both video controls, and the actual form mount and retry. Verify hover feedback in both directions with the shared 220 ms token; use the shared 260 ms token for chevrons and check reduced motion.

## Local pilot check

Chromium at 390 px, DPR 1, fresh context, local server and third-party requests blocked, without scrolling. Initial local asset transfer fell from 1,810 KiB to 614 KiB (excluding HTML), and the hero request from 116 KiB to 18 KiB. This is a one-run transfer comparison, not a production speed benchmark.
