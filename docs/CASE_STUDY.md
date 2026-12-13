# Case Study — BM Envios Bilingual Platform

**Portfolio edition.** This case study describes a client-authorized
engagement. It presents the product thinking and engineering decisions
behind a real project; it is not itself the client's live production site.

## The challenge

BM Envios needed a bilingual (Spanish/English) marketing and
lead-generation website to present its US-to-Latin America shipping and
Miami mailbox services to two audiences with different defaults: Spanish
as the primary market language, English as a fully supported secondary
experience — not an afterthought bolted on later.

Constraints that shaped the work:

- **Content and operational facts were incomplete.** Rates, transit times,
  country-specific service availability, and legal copy were not yet
  finalized by the client. The product had to be built so that unverified
  claims are structurally impossible to publish, rather than relying on
  content discipline alone.
- **Forms had to demonstrate real interaction without a live backend.**
  The engagement's current phase does not yet have an approved production
  submission endpoint, privacy policy, or terms of service — so the
  product needed working, accessible, validated forms that visibly and
  verifiably transmit and store nothing, rather than either faking success
  or omitting the interaction entirely.
- **SEO risk needed a hard off-switch.** A portfolio/staging deployment
  must never accidentally get indexed before the client authorizes public
  launch.

## Process and role

**Giomar Maestre led this engagement end to end**: discovery and
information architecture, brand direction, UX/UI and responsive design
system decisions, the Next.js implementation architecture, localization
strategy, accessibility approach, SEO/indexing model, and QA direction.

The work proceeded through a sequence of scoped, independently verified
delivery gates — foundation and Home, then core marketing pages, then
service/country detail pages, then the conversion and legal boundary —
each with its own explicit acceptance criteria, automated test coverage,
and an independent review pass before moving to the next, rather than one
large undifferentiated build.

## Key decisions

**One dynamic route, one typed content registry.** Rather than a route
folder per page (which would risk drifting ES/EN component trees), every
non-Home page is resolved through a single catch-all route and a typed
registry keyed by a stable route key. This makes an invalid internal link
or a locale-mismatched href a compile-time or test-time error, not a
runtime surprise. See [`ARCHITECTURE.md`](./ARCHITECTURE.md).

**A content-status field, not a content policy document.** Every piece of
long-form copy in the typed content model carries a status
(`verified-public`, `proposed`, etc. internally) precisely so that
unconfirmed operational claims — a rate, a transit time, a country's
service availability — are flagged at the data layer and never rendered,
rather than relying on someone remembering to check a style guide before
publishing.

**Demo forms with a real privacy boundary, not a fake one.** The Quote,
Contact, and Mailbox-registration forms are fully interactive and
accessible — client-side validation, error recovery, keyboard operability,
a real success state — built against a small adapter interface whose only
implementation today is a local, synchronous function that transmits and
stores nothing. Because the interface is well-defined, a future production
adapter is a swap-in, not a rewrite. The "nothing leaves the browser"
guarantee is verified with live network instrumentation in the automated
test suite, not just asserted in a comment.

**An indexing switch that means what it says.** SEO indexing is gated by a
single environment variable, off by default, with the conversion and
legal routes forced non-indexable independently of that switch — so a
demo/staging deployment cannot accidentally leak into search results, and
launching indexing later is a one-variable change, not a re-audit.

## Outcome

A bilingual, accessible, fully statically-generated Next.js application:
42 localized canonical pages, zero unresolved automated accessibility
violations, a documented and independently verified test suite (see
[`QUALITY_AND_ACCESSIBILITY.md`](./QUALITY_AND_ACCESSIBILITY.md)), and a
form layer that can demonstrate the full lead-capture experience to
stakeholders and users today while remaining safe to show publicly before
a production backend, privacy policy, and terms of service exist.

## What this case study does not claim

No shipment tracking, payment processing, authentication, live CRM
integration, verified transit times or rates, third-party certifications,
business performance metrics, a measured Lighthouse score, or a production
deployment. Those are explicitly out of scope for this portfolio edition;
see [`QUALITY_AND_ACCESSIBILITY.md`](./QUALITY_AND_ACCESSIBILITY.md) for
the full list of known limitations.
