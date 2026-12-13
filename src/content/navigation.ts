import type { AppLocale } from "@/i18n/routing";
import { canonicalRoutes } from "@/lib/routes";

/** Typed lookup from the canonical route table, keyed by route_key. */
function routeFor(key: string, locale: AppLocale): string {
  const entry = canonicalRoutes.find((r) => r.key === key);
  if (!entry) throw new Error(`Unknown route key: ${key}`);
  return entry[locale];
}

export interface NavItem {
  /** i18n message key under `navigation.*`. */
  labelKey: string;
  routeKey: string;
}

/**
 * Primary navigation items. Every route key resolves through the typed
 * canonical route table -- no hardcoded locale-specific slugs in
 * components. Every destination listed here is implemented as a real page.
 */
export const primaryNavItems: NavItem[] = [
  { labelKey: "navigation.home", routeKey: "home" },
  { labelKey: "navigation.services", routeKey: "services" },
  { labelKey: "navigation.countries", routeKey: "countries" },
  { labelKey: "navigation.howItWorks", routeKey: "how_it_works" },
  { labelKey: "navigation.about", routeKey: "about" },
  { labelKey: "navigation.faq", routeKey: "faq" },
  { labelKey: "navigation.contact", routeKey: "contact" },
];

export function resolveNavHref(routeKey: string, locale: AppLocale): string {
  return routeFor(routeKey, locale);
}

export function homeHref(locale: AppLocale): string {
  return routeFor("home", locale);
}

export function quoteHref(locale: AppLocale): string {
  return routeFor("quote", locale);
}

export function registrationHref(locale: AppLocale): string {
  return routeFor("registration", locale);
}
