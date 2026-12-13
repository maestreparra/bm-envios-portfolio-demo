import type { CanonicalRouteKey } from "@/lib/routes";

/**
 * Typed, locale-agnostic Home content data. Visible copy lives in the
 * message catalogs (`src/messages/es.json`, `src/messages/en.json`) and is
 * resolved at render time via `useTranslations`/`getTranslations` -- this
 * module only defines stable identifiers, ordering, and route mapping so
 * ES/EN JSX branches are never duplicated.
 */

export interface ProcessStep {
  id: "quote-or-mailbox" | "ship-to-miami" | "dispatch-and-delivery";
  number: string;
}

export const processSteps: ProcessStep[] = [
  { id: "quote-or-mailbox", number: "01" },
  { id: "ship-to-miami", number: "02" },
  { id: "dispatch-and-delivery", number: "03" },
];

export interface ServiceItem {
  id: "air" | "ocean" | "door";
  /** Canonical route key from src/lib/routes.ts. */
  routeKey: CanonicalRouteKey;
}

export const serviceItems: ServiceItem[] = [
  { id: "air", routeKey: "air_freight" },
  { id: "ocean", routeKey: "ocean_freight" },
  { id: "door", routeKey: "door_to_door" },
];

export interface CountryItem {
  id: "venezuela" | "colombia" | "costa-rica";
  name: string;
  routeKey: CanonicalRouteKey;
}

export const countryItems: CountryItem[] = [
  { id: "venezuela", name: "Venezuela", routeKey: "country_venezuela" },
  { id: "colombia", name: "Colombia", routeKey: "country_colombia" },
  { id: "costa-rica", name: "Costa Rica", routeKey: "country_costa_rica" },
];

export interface FaqItem {
  id: "faq-1" | "faq-2" | "faq-3" | "faq-4" | "faq-5";
}

export const faqItems: FaqItem[] = [
  { id: "faq-1" },
  { id: "faq-2" },
  { id: "faq-3" },
  { id: "faq-4" },
  { id: "faq-5" },
];

export interface TrustPoint {
  id: "coverage" | "mailbox" | "support";
}

export const trustPoints: TrustPoint[] = [{ id: "coverage" }, { id: "mailbox" }, { id: "support" }];
