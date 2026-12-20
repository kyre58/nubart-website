# Full redesign repository handoff

**Prepared for:** Rosa  
**Snapshot:** 2026-12-19
**Purpose:** Review and continue the redesign from this complete working tree. This is not a production release or a per-page change package.

## Transfer boundary

- The working branch is `redesign` and tracks `origin/redesign`; inspect `git log` and `git status` to identify the exact checkpoint being transferred.
- Transfer the complete reviewed source tree, including generated audit reports and untracked documentation; a fresh clone can omit uncommitted state. Verify the destination with `git status` and the latest commit hash.
- This is not a production release. No deployment is part of the Bootstrap/Dewi migration request.
- The site is static HTML/CSS/JS and has no build step. Static and local runtime reports are not production/CDN audits.

## Read first

1. [`../AGENTS.md`](../../AGENTS.md) and [`../../CLAUDE.md`](../../CLAUDE.md) – project rules, content/SEO safeguards, ownership, and commit policy.
2. [`README.md`](README.md) – design-system workflow and page references.
3. [`SHARED-COMPONENTS.md`](SHARED-COMPONENTS.md) – shared markup, component ownership, and motion rules.
4. [`MIGRATION-PLAN.md`](MIGRATION-PLAN.md) – sitewide sequence and execution history.
5. [`ENGLISH-LEGACY-EXIT.md`](ENGLISH-LEGACY-EXIT.md) – historical English-site Bootstrap/Dewi migration notes.
6. The generated reports linked from [`SITE-INVENTORY.md`](SITE-INVENTORY.md), [`SITE-LINK-AUDIT.md`](SITE-LINK-AUDIT.md), and [`TRANSITIVE-ASSET-AUDIT.md`](TRANSITIVE-ASSET-AUDIT.md).

`docs/design-system/APPLY.md` is a blank template for a separate page-batch ZIP, not the instructions for this whole-repository transfer. The `pages/*/APPLY.md` files are design references and, in some cases, older batch-specific notes; check them against the current HTML and upstream before using them. They are not approval to overwrite live content or metadata.

## Current state

The sitewide direct Bootstrap, Bootstrap Icons, and Dewi dependency exit is complete across all locales, including the seven sitemap-listed Terms pages (presentation-only; legal text preserved). The unused Bootstrap/Bootstrap Icons vendor directories and Dewi `style.css`, `custom.css`, `main.js`, and `main-min.js` files were removed after the route inventory and static transitive asset graph reported zero consumers. The migration checkpoint `d7b9a855` was committed and pushed to `origin/redesign`; no deployment was made. The requested `upstream/master` sync at `211e64e3` has been resolved in the working tree, including 14 content conflicts, but remains an uncommitted merge for Rosa to review and complete. The refreshed inventory covers 577 HTML files and 379 sitemap routes; the graph scans 34 CSS and 26 JS assets with zero missing direct or transitive references. Static dependency, link, component-sync, and diff checks pass. Browser visual/runtime and physical print parity remain unverified; external integrations and production/CDN behavior were not tested.

The direct Bootstrap/Dewi migration is **complete**:

- The inventory covers 577 tracked HTML files and 379 sitemap routes; zero pages directly reference Bootstrap, Bootstrap Icons, Dewi CSS, or Dewi JS.
- All seven sitemap-listed Terms routes were migrated presentation-only with legal wording, metadata, routes, and indexing preserved. The unused legacy vendor/source files were removed after zero-consumer and transitive-asset checks.
- No routes contain static `data-bs-*` hooks. Do not infer that a `noindex` page is private: `noindex` is not access control.
- The remaining gates are browser/visual/print, runtime integration, and production-output verification; no deployment was performed.

## Review gates and known findings

- **Presentation-only scope:** migration is complete for the 87 owner-approved noindex/special routes and the seven sitemap-listed Terms routes. Legal wording, access behavior, indexing, and routes were preserved; no contract copy or access policy was changed.
- **Upstream/master integration:** fetched `upstream/master` at `211e64e3` (six commits). Fourteen content conflicts were resolved by keeping redesign-specific structure and Bootstrap-free presentation while selectively integrating compatible upstream copy/casing changes. Nine AI-TRANSLATE agreement pages were kept byte-for-byte at the pre-merge redesign version because upstream added unapproved legal clauses; policy/notice body text was also preserved while shared footer labels were synchronized. The English TRANSLATE landing’s visible text, metadata, and JSON-LD match that upstream snapshot. No deployment was performed. The merge is resolved but uncommitted, as repository policy reserves commits and pushes for Rosa.
- **External integrations:** forms, consent, analytics, and hosted video were not fully verified because outbound requests were blocked. Do not submit live leads or treat local blocked-vendor errors as proof of a production failure.
- **Local runtime audit:** the latest full checkout crawl is the 2026-12-08 report for 571 pages, not the current 577-page inventory. It recorded local request errors and blocked-vendor exceptions, including seven `GLightbox is not defined` errors from the old Dewi initializer on Terms routes. Those script tags and files have since been removed, but the fix was not browser/runtime-verified. Refresh the crawl before release; it is local and does not audit production output or CDN behavior.
- **Static link audit:** the refreshed scan covers 32,651 references across 577 files. It found no missing local targets, broken fragments, duplicate IDs, or sitemap routes without HTML. It lists 142 pages without inbound internal links and 156 pages not reachable from the root homepage; these are review leads, not retirement recommendations.
- **Preview safety:** root `_headers` applies `X-Robots-Tag: noindex, nofollow` to this fork only. Do not deploy that file to production or mistake `noindex` for access control. The HTML still contains production analytics and live form destinations; use isolated preview configuration before sharing a public demo.

## Verification commands

Run from the repository root after changes:

```sh
python3 .claude/scripts/audit-site-dependencies.py --check
python3 .claude/scripts/audit-site-links.py --check
python3 .claude/scripts/audit-asset-graph.py --check
python3 .claude/scripts/sync-design-components.py --check
git diff --check
```

The current static snapshot passes these checks. The reviewed dependency allowlist is empty. The generated dependency inventory, link audit, and asset graph are current; the graph reports zero missing direct or transitive assets. `node .claude/scripts/audit-runtime-site.mjs` performs a local crawl, blocks all off-site requests, and is not a production test; it was not run for this batch.

## Suggested next steps

1. Review the resolved merge diff and complete the merge commit/push through Rosa’s normal repository workflow; the current working tree is intentionally uncommitted.
2. Preserve the presentation-only Terms changes, legal wording, routes, and access/indexing behavior.
3. Browser/runtime, accessibility, print, external integration, and production/CDN checks remain outstanding; do not deploy without separate authorization.
4. Refresh the stale local runtime report and plan safe production-output verification before release.
