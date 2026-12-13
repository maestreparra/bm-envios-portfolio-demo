import type { AppLocale } from "@/i18n/routing";
import { canonicalRoutes, type CanonicalRouteKey } from "@/lib/routes";

/**
 * Typed core-page registry. Five reusable route keys, each with
 * one ES and one EN `CorePageDefinition`, rendered through a typed
 * `PageTemplate`.
 */

/** The five core route keys, matching entries in `canonicalRoutes`. */
export const CORE_ROUTE_KEYS = ["about", "services", "countries", "how_it_works", "faq"] as const;
export type CoreRouteKey = (typeof CORE_ROUTE_KEYS)[number];

export type PageTemplate = "editorial" | "hub" | "process" | "faq";

export interface LocalizedSeo {
  title: string;
  description: string;
}

/** A locally-hosted, build-time-approved image reference (no external URLs). */
export interface ApprovedImageReference {
  /** Path under /public, e.g. "/images/about-hero.webp". */
  src: string;
  width: number;
  height: number;
  /** Empty string for decorative images. */
  alt: string;
}

/** A link resolved through a canonical route key -- never a raw string path. */
export interface RouteAction {
  labelKey: string;
  routeKey: CanonicalRouteKey;
}

export interface PageHeroContent {
  eyebrow?: string;
  title: string;
  body: string;
  image: ApprovedImageReference;
  primaryAction?: RouteAction;
  secondaryAction?: RouteAction;
}

export interface BreadcrumbCrumb {
  labelKey: "navigation.home" | string;
  routeKey?: CanonicalRouteKey;
  current?: boolean;
}

/** A single freeform content section rendered by `ContentSection`. */
export interface TextSection {
  kind: "text";
  heading?: string;
  lead?: string;
  paragraphs: string[];
  image?: ApprovedImageReference;
  variant?: "panel" | "card" | "plain";
}

/**
 * The card action label, contextual to what the card actually links to
 * "Ver servicio" is wrong on a country or
 * general/related-topic card. Each value is a literal `src/messages/*.json`
 * key under `actions.*`.
 */
export type CardActionLabelKey = "actions.seeService" | "actions.seeDestination" | "actions.learnMore" | "actions.exploreTopic";

/** A grid of typed cards whose hrefs resolve through route keys. */
export interface RouteCard {
  routeKey: CanonicalRouteKey;
  title: string;
  description: string;
  note?: string;
  image?: ApprovedImageReference;
  /** Required: which contextual action label this card should render. */
  actionLabelKey: CardActionLabelKey;
}

export interface CardGridSection {
  kind: "cardGrid";
  heading?: string;
  intro?: string;
  cards: RouteCard[];
  variant?: "panel" | "card" | "plain";
}

/** An ordered process step (no time/price/guarantee claims). */
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProcessSection {
  kind: "process";
  heading?: string;
  steps: ProcessStep[];
}

/** A single FAQ question/answer pair. */
export interface FaqItemContent {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSection {
  kind: "faqGroup";
  heading?: string;
  items: FaqItemContent[];
}

export type TypedSection = TextSection | CardGridSection | ProcessSection | FaqSection;

export interface TypedCta {
  heading: string;
  body: string;
  primaryAction: RouteAction;
  secondaryAction?: RouteAction;
}

export interface CorePageDefinition {
  routeKey: CoreRouteKey;
  template: PageTemplate;
  seo: LocalizedSeo;
  breadcrumb?: BreadcrumbCrumb[];
  hero: PageHeroContent;
  sections: readonly TypedSection[];
  cta?: TypedCta;
}

export interface LocalizedCorePageDefinition {
  es: CorePageDefinition;
  en: CorePageDefinition;
}

/** Registry entry: one route key mapped to its ES/EN definitions and template. */
export interface PageRegistryEntry {
  routeKey: CoreRouteKey;
  template: PageTemplate;
  content: LocalizedCorePageDefinition;
}

/**
 * Resolve a core page definition for an exact locale-prefixed path (e.g.
 * "/es/nosotros" or "/en/about-us"). Returns undefined for any path that is
 * not one of the ten canonical core URLs -- callers must call notFound().
 */
export function resolveCorePageByPath(
  registry: readonly PageRegistryEntry[],
  path: string,
): { entry: PageRegistryEntry; locale: AppLocale } | undefined {
  for (const entry of registry) {
    const route = canonicalRoutes.find((r) => r.key === entry.routeKey);
    if (!route) continue;
    if (route.es === path) return { entry, locale: "es" };
    if (route.en === path) return { entry, locale: "en" };
  }
  return undefined;
}

/** Look up a registry entry by its stable route key. */
export function resolveCorePageByKey(
  registry: readonly PageRegistryEntry[],
  routeKey: string,
): PageRegistryEntry | undefined {
  return registry.find((entry) => entry.routeKey === routeKey);
}

/* ------------------------------------------------------------------------
 * Service and Country detail families.
 * Ten typed detail route keys (seven service + three country), rendered
 * through exactly two reusable template families (`serviceDetail`,
 * `countryDetail`).
 * ------------------------------------------------------------------------ */

/** The seven service-detail route keys, matching entries in `canonicalRoutes`. */
export const SERVICE_DETAIL_ROUTE_KEYS = [
  "air_freight",
  "ocean_freight",
  "door_to_door",
  "mailbox",
  "consolidation_storage",
  "domestic_ground_freight",
  "personal_shopper",
] as const;
export type ServiceDetailRouteKey = (typeof SERVICE_DETAIL_ROUTE_KEYS)[number];

/** The three country-detail route keys, matching entries in `canonicalRoutes`. */
export const COUNTRY_DETAIL_ROUTE_KEYS = ["country_venezuela", "country_colombia", "country_costa_rica"] as const;
export type CountryDetailRouteKey = (typeof COUNTRY_DETAIL_ROUTE_KEYS)[number];

/** All ten detail route keys, derived (not manually duplicated) from the two families above. */
export const DETAIL_ROUTE_KEYS = [...SERVICE_DETAIL_ROUTE_KEYS, ...COUNTRY_DETAIL_ROUTE_KEYS] as const;
export type DetailRouteKey = ServiceDetailRouteKey | CountryDetailRouteKey;

export type DetailTemplate = "serviceDetail" | "countryDetail";

/**
 * A neutral, non-operational confirmation note -- the portfolio-safe
 * replacement for the protected prototype's internal "pending conditions"
 * placeholder box. Never renders a rate, schedule, guarantee, or other
 * unverified operational claim; only a portfolio-safe prompt to confirm
 * with BM Envios before shipping.
 */
export interface DetailGuidanceNote {
  title: string;
  body: string;
}

/** Guidance panel: one meaningful image, one lead, exactly two explanatory paragraphs, one neutral note. */
export interface DetailGuidanceContent {
  heading: string;
  lead: string;
  paragraphs: readonly [string, string];
  image: ApprovedImageReference;
  note: DetailGuidanceNote;
}

export interface DetailInfoCard {
  title: string;
  body: string;
}

/** Three-card key-information section. */
export interface DetailInfoGridContent {
  heading: string;
  intro: string;
  cards: readonly [DetailInfoCard, DetailInfoCard, DetailInfoCard];
}

/** Ordered three-step process. Reuses `ProcessStep` (no time/price/guarantee claims). */
export interface DetailProcessContent {
  heading: string;
  steps: readonly [ProcessStep, ProcessStep, ProcessStep];
}

/**
 * A detail-page breadcrumb crumb with a *required* `routeKey` -- even the
 * current (non-linked) crumb carries its own route key, so
 * `BreadcrumbStructuredData` can resolve all three canonical absolute URLs
 * from the same array that `Breadcrumbs` renders visually (it still renders
 * the current crumb as plain text, per its own `current` check).
 * Structurally assignable to the core-page `BreadcrumbCrumb` (whose
 * `routeKey` is optional).
 */
export interface DetailBreadcrumbCrumb {
  labelKey: string;
  routeKey: CanonicalRouteKey;
  current?: boolean;
}

export interface DetailPageDefinition {
  routeKey: DetailRouteKey;
  template: DetailTemplate;
  seo: LocalizedSeo;
  /** Exactly three crumbs: Home, parent hub (Services/Countries), current detail page. */
  breadcrumb: readonly [DetailBreadcrumbCrumb, DetailBreadcrumbCrumb, DetailBreadcrumbCrumb];
  hero: PageHeroContent;
  guidance: DetailGuidanceContent;
  infoGrid: DetailInfoGridContent;
  process: DetailProcessContent;
  cta: TypedCta;
  /**
   * Internal content provenance/status -- e.g. "verified-public" (service
   * existence) or "proposed" (portfolio-safe explanatory copy). Never
   * rendered in JSX; present only for maintainers reading this module.
   */
  contentStatus: "verified-public" | "proposed";
}

export interface LocalizedDetailPageDefinition {
  es: DetailPageDefinition;
  en: DetailPageDefinition;
}

/** Detail registry entry: one route key mapped to its ES/EN definitions and template. */
export interface DetailPageRegistryEntry {
  routeKey: DetailRouteKey;
  template: DetailTemplate;
  content: LocalizedDetailPageDefinition;
}

/**
 * Union of every non-Home registry entry (core + detail + conversion +
 * legal) rendered through the catch-all route. The conversion/legal member
 * types (`ConversionPageRegistryEntry`, `LegalPageRegistryEntry`) are
 * declared further down this file -- safe, since TypeScript resolves type
 * aliases lazily regardless of declaration order within a module.
 */
export type AnyPageRegistryEntry = PageRegistryEntry | DetailPageRegistryEntry | ConversionPageRegistryEntry | LegalPageRegistryEntry;

/**
 * Resolve any registry entry (core or detail) for an exact locale-prefixed
 * path. Generic over the entry shape so the same resolution logic serves the
 * five-key core registry, the ten-key detail registry, and their fifteen-key
 * union -- no second, manually-drifting path-matching implementation.
 */
export function resolvePageByPath<T extends { routeKey: string }>(
  registry: readonly T[],
  path: string,
): { entry: T; locale: AppLocale } | undefined {
  for (const entry of registry) {
    const route = canonicalRoutes.find((r) => r.key === entry.routeKey);
    if (!route) continue;
    if (route.es === path) return { entry, locale: "es" };
    if (route.en === path) return { entry, locale: "en" };
  }
  return undefined;
}

/** Look up any registry entry (core or detail) by its stable route key. */
export function resolvePageByKey<T extends { routeKey: string }>(
  registry: readonly T[],
  routeKey: string,
): T | undefined {
  return registry.find((entry) => entry.routeKey === routeKey);
}

/* ------------------------------------------------------------------------
 * Conversion and legal boundaries.
 * Three conversion route keys (quote, contact, registration) rendered
 * through one `ConversionTemplate` family, and two legal route keys
 * (privacy, terms) rendered through one `LegalTemplate` family.
 * ------------------------------------------------------------------------ */

/** The three conversion route keys, matching entries in `canonicalRoutes`. */
export const CONVERSION_ROUTE_KEYS = ["quote", "contact", "registration"] as const;
export type ConversionRouteKey = (typeof CONVERSION_ROUTE_KEYS)[number];

/** Which demo form (and disclosure variant) a conversion page renders -- identical to its route key. */
export type ConversionVariant = ConversionRouteKey;

/**
 * Short, non-operational supporting copy shown beside the form. Never a
 * rate, schedule, guarantee, or channel claim -- only orienting text
 * (the "form card + contextual info panel" pairing).
 */
export interface ConversionInfoPanelContent {
  heading: string;
  paragraphs: readonly string[];
}

export interface ConversionPageDefinition {
  routeKey: ConversionRouteKey;
  template: "conversion";
  variant: ConversionVariant;
  seo: LocalizedSeo;
  /** Exactly two crumbs: Home, current page. Conversion routes are top-level, not nested under a hub. */
  breadcrumb: readonly [DetailBreadcrumbCrumb, DetailBreadcrumbCrumb];
  /**
   * Image-led hero with one H1 and no actions -- a submit CTA (or any
   * other action) is never placed inside the hero.
   */
  hero: Omit<PageHeroContent, "primaryAction" | "secondaryAction">;
  infoPanel: ConversionInfoPanelContent;
}

export interface LocalizedConversionPageDefinition {
  es: ConversionPageDefinition;
  en: ConversionPageDefinition;
}

export interface ConversionPageRegistryEntry {
  routeKey: ConversionRouteKey;
  template: "conversion";
  content: LocalizedConversionPageDefinition;
}

/** The two legal route keys, matching entries in `canonicalRoutes`. */
export const LEGAL_ROUTE_KEYS = ["privacy", "terms"] as const;
export type LegalRouteKey = (typeof LEGAL_ROUTE_KEYS)[number];

/** One short H2 section of a legal (portfolio-demo notice) page. */
export interface LegalPageSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface LegalPageDefinition {
  routeKey: LegalRouteKey;
  template: "legal";
  seo: LocalizedSeo;
  /** Exactly two crumbs: Home, current page. */
  breadcrumb: readonly [DetailBreadcrumbCrumb, DetailBreadcrumbCrumb];
  /** The visible "Portfolio demonstration / Demostración de portafolio" label. */
  portfolioLabel: string;
  title: string;
  intro: string;
  sections: readonly LegalPageSection[];
  /** The other legal route key, for the required cross-link. */
  crossLinkRouteKey: LegalRouteKey;
  crossLinkLabel: string;
}

export interface LocalizedLegalPageDefinition {
  es: LegalPageDefinition;
  en: LegalPageDefinition;
}

export interface LegalPageRegistryEntry {
  routeKey: LegalRouteKey;
  template: "legal";
  content: LocalizedLegalPageDefinition;
}
