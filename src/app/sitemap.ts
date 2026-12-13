import type { MetadataRoute } from "next";
import { SITE_ORIGIN, isSiteIndexable } from "@/config/site";
import { canonicalRoutes } from "@/lib/routes";
import { corePageRegistry, detailPageRegistry } from "@/content/pages";
import { CONVERSION_ROUTE_KEYS, LEGAL_ROUTE_KEYS } from "@/lib/page-registry";

/**
 * Sitemap gated by SITE_INDEXABLE. Lists Home plus the fifteen implemented
 * core + detail canonical URLs only. Deliberately built from
 * `corePageRegistry` + `detailPageRegistry` (never the combined
 * `pageRegistry`) so the five conversion/legal route keys can never appear
 * here under any `SITE_INDEXABLE` value; the explicit exclusion set below
 * is redundant defense-in-depth on top of that.
 */
const NON_INDEXABLE_ROUTE_KEYS = new Set<string>([...CONVERSION_ROUTE_KEYS, ...LEGAL_ROUTE_KEYS]);

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isSiteIndexable()) return [];

  const implementedKeys = new Set([
    "home",
    ...corePageRegistry.map((entry) => entry.routeKey),
    ...detailPageRegistry.map((entry) => entry.routeKey),
  ]);

  return canonicalRoutes
    .filter((route) => implementedKeys.has(route.key) && !NON_INDEXABLE_ROUTE_KEYS.has(route.key))
    .flatMap((route) => {
      const alternates = { languages: { es: `${SITE_ORIGIN}${route.es}`, en: `${SITE_ORIGIN}${route.en}` } };
      return [
        { url: `${SITE_ORIGIN}${route.es}`, alternates },
        { url: `${SITE_ORIGIN}${route.en}`, alternates },
      ];
    });
}
