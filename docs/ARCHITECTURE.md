# Architecture

This document describes the technical architecture of the BM Envios bilingual marketing and lead-generation platform: the route model, localization strategy, template system, the demo-form privacy boundary, metadata/SEO behavior, and the automated testing architecture.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript 5.9 (strict mode) |
| UI | MUI 9 + Emotion, with a custom theme (tokens, typography, spacing) |
| Localization | `next-intl` 4, Spanish default / English secondary, always-prefixed locales |
| Testing | Vitest + Testing Library (unit/component), Playwright + `@axe-core/playwright` (end-to-end, accessibility) |
| Package manager | pnpm, pinned via Corepack |

No state-management library, CMS, database, analytics SDK, or backend framework is used. The application is a fully static/SSG frontend with zero server-side data dependencies beyond build-time content.

## Route model: one dynamic boundary, one typed registry

Every non-Home page is resolved through a single catch-all route,
`src/app/[locale]/[...segments]/page.tsx`, backed by one typed content
registry (`src/lib/page-registry.ts` + `src/content/pages/*`). There is no
per-page route folder and no duplicated component tree per locale — every
page renders once, driven by locale-keyed content.

```text
pageRegistry (20 non-Home keys)
  corePageRegistry        5 keys   -> About, Services, Countries, How It Works, FAQ
  detailPageRegistry     10 keys   -> 7 service details + 3 country details
  conversionPageRegistry  3 keys   -> Quote, Contact, Mailbox registration (demo forms)
  legalPageRegistry       2 keys   -> Privacy notice, Terms notice (portfolio-demo only)
```

Each registry entry carries a `template` discriminator, resolved by the
catch-all route into one of six reusable template components:

```text
EditorialTemplate        -> About
HubTemplate               -> Services, Countries
ProcessTemplate           -> How It Works
FaqTemplate               -> FAQ
ServiceDetailTemplate     -> the 7 service-detail pages
CountryDetailTemplate     -> the 3 country-detail pages
ConversionTemplate        -> Quote, Contact, Mailbox registration
LegalTemplate             -> Privacy notice, Terms notice
```

Combined with the two Home locales, the site exposes **42 localized
canonical pages** (2 Home + 20 keys × 2 locales), all generated at build
time via `generateStaticParams()`. Route keys — never translated titles or
hand-built strings — drive every internal link, breadcrumb, CTA, and locale
switch, so a link can never silently point at the wrong locale's page.

**Legacy alias redirects.** 57 alternate/legacy paths (from an earlier
prototype iteration) plus 3 non-locale legacy redirects (the root path and
two historical public URLs) issue permanent (308) redirects to their exact
canonical destination, so no duplicate content is ever indexable.

**Unknown routes** — invalid locale segments, unmapped paths, and
not-yet-built route families — resolve to a real HTTP 404 with the
document's own localized not-found page, never a client-side-only 404.

## Localization

- Locale prefix is always present (`/es/...`, `/en/...`); there is no
  unprefixed default.
- A first-visit language dialog offers an explicit choice; the choice
  persists in `localStorage` under `bm_locale`. Declining defaults to
  Spanish.
- Switching locale from the persistent header selector preserves the
  logical route (via the route-key resolver), the query string, and the
  URL fragment — e.g. `/es/servicios/carga-aerea?source=x#detalle` becomes
  `/en/services/air-freight?source=x#detalle`, never a naive `/es`→`/en`
  string replace.
- All UI copy lives in typed message catalogs (`src/messages/es.json`,
  `en.json`); long-form page content lives in typed content modules under
  `src/content/pages/`. English is a meaning-equivalent adaptation of the
  Spanish baseline, not a mechanical translation, and is written to
  tolerate the text-length expansion English commonly needs.

## Metadata, SEO, and indexing

`buildLocalizedMetadata()` (`src/lib/metadata.ts`) generates, for every
page: a self-referencing canonical URL, reciprocal `hreflang` alternates for
`es`/`en`, an `x-default` pointing at the Spanish canonical, and localized
Open Graph values.

Indexing is opt-in and environment-gated:

- **Default (no `SITE_INDEXABLE` set):** every page is `noindex, nofollow`
  and the sitemap is empty — the safe default for a portfolio deployment.
- **`SITE_INDEXABLE=true`:** Home and the core/detail marketing pages
  become `index, follow` and appear in `sitemap.xml`.
- **Conversion and legal pages are the one exception:** they carry a
  dedicated `indexing: "always-noindex"` policy that forces
  `noindex, nofollow, nocache` and excludes them from the sitemap
  **regardless of `SITE_INDEXABLE`** — because they are demo forms and
  portfolio notices, not content intended for search results, ever.

One `Organization` JSON-LD record appears on Home; every detail page emits
one three-item `BreadcrumbList` JSON-LD object with real canonical absolute
URLs. No `Service`, `Offer`, `Product`, `LocalBusiness`, rating, price, or
availability structured data is emitted anywhere, because none of those
facts are independently verified for public claim.

## The demo-form privacy boundary

Three pages (Quote, Contact, Mailbox registration) demonstrate a complete,
accessible lead-capture interaction — validation, focus management, error
recovery, success state — **without any backend**. This is a deliberate
architectural boundary, not a missing feature:

- Validation (`src/features/forms/validation.ts`) is pure, dependency-free
  TypeScript: trimmed-value checks, per-field rules, no external
  validation library.
- The "submission" adapter (`src/features/forms/demo-adapter.ts`) is a
  local, synchronous, in-memory function. It never calls `fetch`,
  `XMLHttpRequest`, `sendBeacon`, a Server Action, or any third-party SDK;
  it never writes to `localStorage`, `sessionStorage`, cookies, IndexedDB,
  Cache Storage, or the console. It resolves deterministically to
  `{ status: "demo-complete" }`, or to a test-injectable recoverable
  failure used only by the automated test suite (never exposed via a
  URL parameter or production UI control).
- A visible disclosure, associated with the form via `aria-describedby`,
  appears before the first field on every conversion page, and the
  acknowledgement checkbox is explicit that no data is sent or stored.
- This boundary is independently verified by both unit tests (spying on
  every network/storage/console primitive) and Playwright tests that
  attach live network listeners during a real form fill-and-submit
  cycle and assert zero requests fired.

The adapter is intentionally isolated behind a small typed interface
(`DemoSubmissionAdapter<T>`) so a future production integration can replace
it without touching the form components, validation, or page content.

## Accessibility and responsive architecture

- Templates are Server Components by default; `"use client"` is used only
  where genuine interactivity exists (the header's language menu and
  mobile drawer, the first-visit language dialog, the FAQ accordion, and
  the two demo-form components).
- The document layout owns exactly one `<main id="main-content">`; no
  template nests a second `<main>`.
- Every page has exactly one `<h1>` and a logical heading order.
- Interactive targets are designed to a 44×44 CSS-pixel minimum; this is
  verified by automated tests on a representative sample of controls
  (submit buttons and the acknowledgement checkbox on the conversion
  forms), not measured across every control on every page. Visible focus
  indicators and full keyboard operability (no traps) apply site-wide.
- `prefers-reduced-motion: reduce` is respected wherever motion exists.
- Responsive composition is verified with no horizontal overflow at
  390, 600, 768, 899, 900, 1199, 1200, and 1440 px, and content reflows
  correctly at 200% zoom-equivalent viewport widths.

## Testing architecture

| Layer | Tool | What it covers |
|---|---|---|
| Unit/component | Vitest + Testing Library | Route/registry invariants, message-catalog completeness, form validation edge cases, the demo adapter's network/storage/console isolation, locale-switch and header-menu logic |
| End-to-end | Playwright + axe-core | Every canonical route (200/404/redirect), locale switching, metadata/hreflang/sitemap behavior, keyboard-only form completion, focus/error/success/reset flows, accessibility scans, responsive overflow checks, visual screenshot capture |

See [`QUALITY_AND_ACCESSIBILITY.md`](./QUALITY_AND_ACCESSIBILITY.md) for the
exact verified command list and current test totals.
