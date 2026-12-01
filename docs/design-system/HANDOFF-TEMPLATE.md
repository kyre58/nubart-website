# Design handoff — [batch and date]

- **Upstream revision:** `[hash]`
- **Reference pages:** `[page path(s)]`
- **Goal:** [One or two sentences on what changed.]

## Files to install

List exact repo-relative paths. Separate new CSS and page-specific files from assets or dependencies already present in Nubart's repo. Include needed JS, fonts, icons, and image variants. Exclude screenshots, performance artifacts, `_headers`, and anything specific to the preview deployment.

## Apply to the current pages

For each page, list the stylesheet order, the markup to update, and the component classes to add or replace. For a complex change, include a short snippet or a focused diff as a guide. Keep the bundled HTML for reference rather than using it to overwrite the current page.

- **Page path:**
- **Styles / scripts to load:**
- **Sections and new classes:**
- **Legacy dependencies to keep or remove:**
- **Possible overlap with changes made since the upstream revision:**

Keep the maintainer's current copy, URLs, meta tags, JSON-LD, canonical and hreflang. List any proposed exceptions for approval; don't apply them implicitly.

## Verify after applying

- [ ] Check mobile, tablet and desktop at the final page URL.
- [ ] Check navigation, keyboard focus, motion preferences, and internal links.
- [ ] Open and close forms and lightboxes; exercise calculator steps, estimates, and print where present. Do not create test leads in production.
- [ ] Confirm no missing assets or new JavaScript errors. Check that metadata and content owned by the maintainer are unchanged.
