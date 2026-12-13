# Quality and Accessibility

This document records the verified automated test evidence for this
repository, its accessibility scope, the responsive testing matrix, SEO/
indexing behavior, and known limitations. All figures below are the actual
result of running the commands listed, on this codebase, with Node 22.22.3
and pnpm 10.20.0 — not aspirational targets.

## Verified commands and totals

| Command | Result |
|---|---|
| `pnpm install --frozen-lockfile` | Exit 0 |
| `pnpm lint` | Exit 0 |
| `pnpm typecheck` | Exit 0, no diagnostics |
| `pnpm test -- --run` | Exit 0 — **184/184** unit/component tests (17 files) |
| `pnpm build` | Exit 0 — 46 static pages generated |
| `CI=1 pnpm test:e2e` | Exit 0 — **608/608** Playwright tests |
| `pnpm audit --audit-level=high` | Exit 0 — no known vulnerabilities |
| `pnpm audit --prod --audit-level=high` | Exit 0 — no known vulnerabilities |

These are the same commands the CI workflow (`.github/workflows/ci.yml`)
runs on every pull request and push.

## What the automated suite covers

- **Routing:** every one of the 42 canonical localized pages returns 200
  with the correct document language, exactly one `<h1>`, and exactly one
  layout-owned `<main id="main-content">`; unknown paths and invalid
  locale segments return a real 404; every legacy alias redirects
  permanently to its exact canonical destination.
- **Localization:** locale switching preserves the logical route, query
  string, and URL fragment across all route families (core pages, service
  and country details, conversion forms, legal notices).
- **Metadata/SEO:** self-referencing canonical, reciprocal `hreflang`,
  `x-default`, and sitemap membership are asserted per page, in both the
  default (non-indexable) and `SITE_INDEXABLE=true` build modes; the three
  conversion routes and two legal routes are asserted `noindex,nofollow`
  and absent from the sitemap in **both** modes.
- **Forms:** empty/boundary/malformed input handling, error-to-field
  association, focus movement on invalid submission, full keyboard
  completion, local-only success state (data cleared, focus moved,
  reset available), a test-injected recoverable failure with retry, and —
  critically — a live network listener attached during real form
  interaction asserting **zero requests fired** on submission.
- **Accessibility:** automated `axe-core` scans (WCAG 2A/2AA/2.2AA rule
  sets) across Home and every core, detail, conversion, and legal page in
  both locales, reporting zero serious or critical violations.
- **Responsive layout:** no horizontal overflow at 390, 600, 768, 899,
  900, 1199, 1200, and 1440 px; a 200%-zoom-equivalent viewport reflows
  without clipping labels, errors, or controls.
- **Console/runtime hygiene:** representative pages produce zero browser
  console errors and zero uncaught page errors during automated runs.

## Accessibility scope

Target: WCAG 2.2 AA, verified through a combination of automated scanning
(`@axe-core/playwright`) and explicit behavioral assertions (keyboard
operability, focus order, live-region announcements, 44×44 px target
sizing, `prefers-reduced-motion` support). This is **automated and
scripted verification**, not a substitute for a manual assistive-technology
audit with real screen readers across browser/AT combinations, which has
not been performed.

## Responsive matrix

| Width | Purpose |
|---|---|
| 390 px | Small mobile |
| 600 px | Large mobile / small tablet transition |
| 768 px | Tablet |
| 899 / 900 px | Compact-to-desktop header breakpoint boundary |
| 1199 / 1200 px | Desktop navigation breakpoint boundary |
| 1440 px | Desktop |

## SEO and indexing behavior

Indexing is opt-in via the `SITE_INDEXABLE` server environment variable and
defaults to **disabled**:

- Unset or any value other than the literal string `"true"` →
  `robots.txt` disallows the entire site and the sitemap is empty.
- `SITE_INDEXABLE=true` → Home and the marketing/detail pages become
  indexable and appear in `sitemap.xml`; the three demo-form routes and two
  legal-notice routes remain forced `noindex, nofollow, nocache` and
  excluded from the sitemap regardless.

This repository does not set `SITE_INDEXABLE`, so it ships in the safe,
non-indexable default.

## Known limitations

- **No Lighthouse score is claimed anywhere in this repository.** The
  approved toolchain does not include Lighthouse. A local diagnostic
  sample (non-Lighthouse, headless-browser timing only) recorded
  page-load completion in the 60–300 ms range for representative routes
  under local conditions; this is informational only and is not a
  performance benchmark.
- No manual assistive-technology (screen reader) audit has been performed;
  automated `axe-core` coverage is not equivalent to one.
- The demo forms are intentionally non-functional beyond local validation
  and state — there is no backend, and none is implied.
- Definitive end-to-end visual user-acceptance testing was explicitly
  deferred by the project owner to a later stage of the process and is not
  represented as complete here.
