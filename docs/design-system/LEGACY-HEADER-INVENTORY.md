# English legacy header inventory

> **Historical snapshot:** The five legacy-navbar pages listed below have since been migrated. No tracked page directly loads Bootstrap, Bootstrap Icons, or Dewi assets, and their unused source files were removed after sitewide consumer/transitive checks. Do not treat the old migration cautions below as current blockers.

## Scope and detection

Scanned tracked English/non-localized HTML, excluding the language directories. A legacy navbar consumer is a page with a `.navbar` class token or the `mobile-nav-toggle` hook. This identifies markup consumers, not every page that still loads shared legacy CSS or JavaScript.

Current worktree snapshot:

- **121** English/non-localized HTML files scanned.
- **87** contain the shared `.nb-site-header`.
- **5** contain the old `.navbar` / `mobile-nav-toggle` implementation.
- **29** contain neither marker. These may be print, support, or custom-layout pages; they are not assumed to need a navbar migration.

The refreshed 2026-12-17 dependency inventory also records 121 English HTML files; this navbar-marker scan remains separate from the Bootstrap/Dewi asset audit.

## Direct legacy navbar consumers

All five pages directly load Bootstrap CSS, Bootstrap Icons, `style.css`, `custom.css`, the Bootstrap bundle, and `main-min.js`.

| Page | Current indexing | Migration caution |
| --- | --- | --- |
| `ai-simultaneous-interpretation/terms-and-conditions.html` | `noindex` | Contract route; owner review and the normal Terms flow required. Preserve legal copy and indexing. |
| `audio-commentary-system/nubart-motion-the-launch.html` | `noindex` | Owner-review route; preserve its existing content and indexing. |
| `audio-guides/terms-conditions.html` | Sitemap-indexed | Contract route; use the normal Terms flow. Preserve its sitemap status, metadata, and legal copy. |
| `card-design-instructions.html` | `noindex` | Preserve its current access and indexing; owner review before migration. |
| `terms-conditions.html` | `noindex` | Contract route; owner review and the normal Terms flow required. Preserve legal copy and indexing. |

## Migration guidance

Replace each old navbar with the shared Nubart header and its page-specific menu data. Preserve link destinations, active states, language and login links, and the page's existing indexing and legal status. Verify desktop and mobile layout, pointer hover, touch, keyboard focus, pressed/open states, and reduced motion before removing old navigation selectors or `main.js` hooks.

This historical navbar-only guidance has been superseded by the completed sitewide Bootstrap/Dewi migration. The vendor directories and Dewi entry files were retired only after all tracked routes and transitive assets were checked. Localized pages were included in the sitewide migration; see [`MIGRATION-PLAN.md`](MIGRATION-PLAN.md) for current status.
