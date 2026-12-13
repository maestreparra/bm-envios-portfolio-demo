# BM Envios — Bilingual Logistics Platform


A bilingual (Spanish/English) marketing and lead-generation platform for a
US-to-Latin-America shipping and Miami mailbox service — built as a
Product Design and UX Engineering portfolio case study.

![Home page, desktop, Spanish](docs/screenshots/home-desktop-es.webp)

## Explore the reduced portfolio build

Use the pinned Node.js and pnpm versions. Run `pnpm install --frozen-lockfile` and `pnpm dev`, then open <http://127.0.0.1:3000/es>. Use the header to switch languages on the equivalent page or open the navigation drawer on mobile.

The overview keeps the hero, trust, process, service/destination cards, mailbox feature, FAQ and action band. The demo includes selected air, ocean, door-to-door and mailbox details, a sample destination, and separate contact, quote and mailbox-registration flows. Use fictional contact details for these forms. The Miami–Caracas coverage graphic is illustrative. Local interactions produce a demo confirmation without an outbound request.

**Code tour.** See `src/theme/` for MUI styling, `src/components/home/` and `src/components/templates/` for reusable UI, `src/content/pages/` and `src/lib/demo-routes.ts` for the public route selection, `src/messages/` for locale strings and `src/features/forms/` for local validation and submission behavior. Run `pnpm build` and `pnpm start` to review a production-mode build locally.

## Portfolio edition — client-authorized

This is a **client-authorized portfolio edition** of a real engagement,
published to showcase the product design and engineering work behind it.
It is **not** the client's live production website, and public visibility
of this repository does not grant permission to reuse the brand, visual
design, or source code shown here — see [`LICENSE`](./LICENSE) and
[`docs/ASSET_AND_ATTRIBUTION.md`](./docs/ASSET_AND_ATTRIBUTION.md).

The broader project documented three interactive demo forms (Quote, Contact and Mailbox registration). This runnable edition preserves local **Quote**, **Contact**, and **Mailbox** demonstrations that **transmit and store no data** — see [Privacy-safe demo forms](#privacy-safe-demo-forms)
below.

## Giomar's role

**Giomar Maestre** led this engagement end to end: discovery and
information architecture, brand direction, UX/UI and responsive
design-system decisions, the Next.js implementation architecture,
localization strategy, accessibility approach, SEO/indexing model, and QA
direction. The sections below document the broader implementation.
Read the full story in [`docs/CASE_STUDY.md`](./docs/CASE_STUDY.md).

## The challenge and the solution

BM Envios needed a Spanish-first, English-fully-supported marketing site
that could demonstrate a complete lead-capture experience before a
production backend, privacy policy, and terms of service existed for the
client's business — without ever risking a fake "message sent"
confirmation, an accidental search-engine indexing, or an unverified
operational claim (a rate, a transit time, a certification) reaching a
public page.

The solution: one typed content registry driving a single dynamic route
(so no page can silently drift out of sync between locales), a
demonstration-only form layer with an independently-verified
zero-network/zero-storage guarantee, and an indexing model that defaults
to fully non-indexable and keeps the conversion/legal routes non-indexable
even when indexing is switched on. See
[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for the full technical
picture.

## Feature set of the broader edition

- **42 localized canonical pages** (Home, About, Services hub + 7 service
  details, Countries hub + 3 country details, How It Works, FAQ, and the
  Quote/Contact/Mailbox-registration/Privacy/Terms pages), each in
  Spanish and English.
- **First-visit language dialog** with a persisted, explicit choice and a
  persistent header locale switcher that preserves the current route,
  query string, and URL fragment when switching language.
- **Three accessible demo forms** (quote request, contact, mailbox
  registration) with real client-side validation, keyboard operability,
  focus management, error recovery, and a local-only success state.
- **57 legacy-alias permanent redirects** plus 3 non-locale legacy
  redirects, so no historical or alternate URL path is left dangling.
- **Server-rendered, localized SEO metadata** on every page: canonical,
  reciprocal `hreflang`, `x-default`, Open Graph, and a gated sitemap.
- **Zero serious/critical automated accessibility violations** across
  every page in both locales (see verified totals below).

## Technology stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript 5.9 (strict)
- **UI:** MUI 9 + Emotion, custom theme
- **Localization:** `next-intl` 4
- **Testing:** Vitest + Testing Library, Playwright + `@axe-core/playwright`
- **Package manager:** pnpm, pinned via Corepack

## Architecture of the broader edition

Every non-Home page is resolved through one dynamic catch-all route and
one typed content registry — not a route folder per page. See
[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for the full route model,
localization strategy, template system, metadata/SEO behavior, and the
demo-form privacy boundary.

## Privacy-safe demo forms

The Quote, Contact, and Mailbox-registration pages are complete,
accessible, validated form experiences with **no backend**. A visible
disclosure appears before every form, and the "submission" adapter is a
local, synchronous, in-memory function: it never calls `fetch`, `XHR`,
`sendBeacon`, or any external service, and never writes to `localStorage`,
`sessionStorage`, cookies, or the console. This guarantee is verified by
both unit tests (spying on every network/storage primitive) and end-to-end
tests that attach a live network listener during real form interaction and
assert zero requests fired. Full detail in
[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md#the-demo-form-privacy-boundary).

## Routes, localization, and SEO of the broader edition

- Locale prefix is always present (`/es/...`, `/en/...`); Spanish is the
  default.
- Indexing is off by default (`SITE_INDEXABLE` unset → sitewide
  `noindex`, empty sitemap); an explicit `SITE_INDEXABLE=true` build makes
  the marketing/detail pages indexable while the three conversion routes
  and two legal-notice routes stay forced non-indexable in every mode.
- See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for the full route
  table and redirect model.

## Accessibility and verified QA

Target: WCAG 2.2 AA, verified with automated `axe-core` scans plus explicit
keyboard/focus/zoom/responsive test coverage. Recorded totals for the broader portfolio edition (before reduction):

| Check | Result |
|---|---|
| Unit/component tests (Vitest) | **184/184** passing |
| End-to-end tests (Playwright) | **608/608** passing |
| Lint / typecheck / build | Clean |
| `pnpm audit` (full and production) | Zero known vulnerabilities |

Full scope, responsive matrix, and known limitations (including that no
Lighthouse score is claimed) are documented in
[`docs/QUALITY_AND_ACCESSIBILITY.md`](./docs/QUALITY_AND_ACCESSIBILITY.md).

## Visual gallery of the broader edition

| | |
|---|---|
| ![Home, desktop, ES](docs/screenshots/home-desktop-es.webp) Home — desktop (ES) | ![Home, mobile, ES](docs/screenshots/home-mobile-es.webp) Home — mobile (ES) |
| ![Services hub, desktop, EN](docs/screenshots/services-desktop-en.webp) Services hub — desktop (EN) | ![Air Freight detail, mobile, EN](docs/screenshots/air-freight-mobile-en.webp) Air Freight detail — mobile (EN) |
| ![Quote demo form, desktop, ES](docs/screenshots/quote-desktop-es.webp) Quote demo form — desktop (ES) | ![Mailbox registration demo form, mobile, EN](docs/screenshots/registration-mobile-en.webp) Mailbox registration demo form — mobile (EN) |

## Design process

- [Figma — Direction A / Home](https://www.figma.com/design/zc0xcv9rhuUtFMdzWn0Eqr/BM-Envios?node-id=43-2)
- [Figma — Responsive & English references](https://www.figma.com/design/zc0xcv9rhuUtFMdzWn0Eqr/BM-Envios?node-id=188-2)
- [Figma — Desktop page set](https://www.figma.com/design/zc0xcv9rhuUtFMdzWn0Eqr/BM-Envios?node-id=140-2)
- [Figma — Shared components](https://www.figma.com/design/zc0xcv9rhuUtFMdzWn0Eqr/BM-Envios?node-id=4-12)
- [Figma Make — Prototype](https://www.figma.com/make/wc8FjmaWmKY1IIDpL388i7/BM-Envios-%E2%80%94-React-MUI-Prototype-v1?t=uDUuWYLJNqYAET07-6)

## Known limitations recorded in the broader edition

- No backend: the demo forms do not submit anywhere and no real request,
  quote, or mailbox is ever created.
- No Lighthouse score is claimed anywhere in this repository.
- No manual assistive-technology (screen reader) audit has been performed;
  automated accessibility scanning is not a substitute for one.
- Definitive end-to-end visual acceptance testing has been explicitly
  deferred to a later stage of the process.

See [`docs/QUALITY_AND_ACCESSIBILITY.md`](./docs/QUALITY_AND_ACCESSIBILITY.md)
for the complete list.

## Rights and attribution

This repository is published under an all-rights-reserved, portfolio-source
notice — see [`LICENSE`](./LICENSE). Third-party open-source dependencies
retain their own licenses; see
[`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md). Brand, photography,
and visual design are shown under separate client-authorized portfolio
permission; see
[`docs/ASSET_AND_ATTRIBUTION.md`](./docs/ASSET_AND_ATTRIBUTION.md).

## Contact

- Repository: [github.com/maestreparra/bm-envios-portfolio-demo](https://github.com/maestreparra/bm-envios-portfolio-demo)
- GitHub profile: [github.com/maestreparra](https://github.com/maestreparra)
- LinkedIn: [linkedin.com/in/maestreparra](https://www.linkedin.com/in/maestreparra/)
- Behance: [behance.net/giomarmaestre](https://www.behance.net/giomarmaestre)

---

## Resumen en español

Esta es una **edición de portafolio autorizada por el cliente** de una
plataforma bilingüe (español/inglés) de marketing y generación de leads
para un servicio de envíos desde Estados Unidos a Latinoamérica y
casillero en Miami. El español es el idioma predeterminado del sitio, con
una experiencia en inglés completamente soportada, no añadida como
segundo plano.

**Rol de Giomar Maestre:** diseño de producto y liderazgo de UX Engineering
de punta a punta — investigación, arquitectura de información, dirección
de marca, decisiones de UX/UI y sistema de diseño responsivo, arquitectura
de implementación en Next.js, estrategia de localización, accesibilidad,
modelo de SEO/indexación, y dirección de QA.

El caso completo documenta tres formularios. La demo ejecutable conserva formularios de cotización, contacto y registro de casillero que **no envía ni
almacena ningún dato** — verificado con instrumentación de red en vivo
dentro de la suite de pruebas automatizadas. Este repositorio no implica
un backend real, ni tarifas, tiempos de tránsito, certificaciones o
métricas de negocio verificadas; consulta
[`docs/QUALITY_AND_ACCESSIBILITY.md`](./docs/QUALITY_AND_ACCESSIBILITY.md)
para el detalle completo de límites conocidos.

La visibilidad pública de este repositorio no otorga permiso para copiar,
redistribuir, desplegar o reutilizar el código fuente ni los activos de
marca — consulta [`LICENSE`](./LICENSE).

## Bundled typefaces

[Inter](https://github.com/rsms/inter) and [Montserrat](https://github.com/JulietaUla/Montserrat) are used under the SIL Open Font License. See [Inter license](docs/licenses/inter-OFL.txt) and [Montserrat license](docs/licenses/montserrat-OFL.txt).

## Portfolio demo scope / Alcance de esta edición

**EN:** This repository contains a reduced, runnable portfolio demo for professional evaluation. It reproduces a selected workflow with sample data. The project narrative, architecture and visuals above describe the broader work.

**ES:** Este repositorio contiene una versión reducida y ejecutable para evaluación profesional. Reproduce un recorrido seleccionado con datos de ejemplo. La descripción, la arquitectura y las capturas anteriores documentan el alcance más amplio del proyecto.
