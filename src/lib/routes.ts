/**
 * Route and redirect contract derived from the approved canonical
 * route/redirect matrix.
 *
 * Home (`/es`, `/en`), all core/detail pages, and all conversion/legal
 * pages are implemented as real pages. Alias/legacy paths redirect
 * (308, permanent) to their canonical path, independent of whether the
 * canonical destination itself renders a page.
 */

export interface RouteEntry {
  /** Stable route key matching the canonical route matrix's `route_key` column. */
  key: string;
  es: string;
  en: string;
}

/** Canonical route table (approved sitemap), keyed by route_key. */
export const canonicalRoutes = [
  { key: "home", es: "/es", en: "/en" },
  { key: "about", es: "/es/nosotros", en: "/en/about-us" },
  { key: "services", es: "/es/servicios", en: "/en/services" },
  { key: "countries", es: "/es/paises", en: "/en/countries" },
  { key: "country_venezuela", es: "/es/paises/venezuela", en: "/en/countries/venezuela" },
  { key: "country_colombia", es: "/es/paises/colombia", en: "/en/countries/colombia" },
  { key: "country_costa_rica", es: "/es/paises/costa-rica", en: "/en/countries/costa-rica" },
  { key: "how_it_works", es: "/es/como-funciona", en: "/en/how-it-works" },
  { key: "faq", es: "/es/preguntas-frecuentes", en: "/en/faq" },
  { key: "quote", es: "/es/cotizar", en: "/en/get-a-quote" },
  { key: "contact", es: "/es/contacto", en: "/en/contact" },
  { key: "registration", es: "/es/registro", en: "/en/register" },
  { key: "air_freight", es: "/es/servicios/carga-aerea", en: "/en/services/air-freight" },
  { key: "ocean_freight", es: "/es/servicios/carga-maritima", en: "/en/services/ocean-freight" },
  { key: "door_to_door", es: "/es/servicios/puerta-a-puerta", en: "/en/services/door-to-door" },
  { key: "mailbox", es: "/es/servicios/casillero", en: "/en/services/mailbox" },
  {
    key: "consolidation_storage",
    es: "/es/servicios/consolidacion-y-almacen",
    en: "/en/services/consolidation-and-storage",
  },
  {
    key: "domestic_ground_freight",
    es: "/es/servicios/carga-terrestre",
    en: "/en/services/domestic-ground-freight",
  },
  { key: "personal_shopper", es: "/es/servicios/personal-shopper", en: "/en/services/personal-shopper" },
  { key: "privacy", es: "/es/politica-de-privacidad", en: "/en/privacy-policy" },
  { key: "terms", es: "/es/terminos-y-condiciones", en: "/en/terms-and-conditions" },
] as const satisfies readonly RouteEntry[];

/**
 * Compile-time union of every valid route key, derived directly from
 * `canonicalRoutes` -- not a second, manually maintained list. Used to type
 * every route-key property (RouteAction, BreadcrumbCrumb, RouteCard) so
 * an invalid key is a build-time error, not just a runtime-guard failure.
 */
export type CanonicalRouteKey = (typeof canonicalRoutes)[number]["key"];

/**
 * Alias -> canonical 308 redirects from the canonical route matrix's
 * `redirect_sources` column, excluding `/`, `/formulario-llamada`, and
 * `/registro`, which are
 * declared directly in `next.config.ts` as they are non-locale-prefixed
 * legacy public URLs.
 */
export const legacyAliasRedirects: { source: string; destination: string; permanent: true }[] = [
  { source: "/es/about-us", destination: "/es/nosotros", permanent: true },
  { source: "/en/nosotros", destination: "/en/about-us", permanent: true },

  { source: "/es/services", destination: "/es/servicios", permanent: true },
  { source: "/en/servicios", destination: "/en/services", permanent: true },

  { source: "/en/destinations", destination: "/en/countries", permanent: true },
  { source: "/es/countries", destination: "/es/paises", permanent: true },
  { source: "/en/paises", destination: "/en/countries", permanent: true },

  { source: "/en/destinations/venezuela", destination: "/en/countries/venezuela", permanent: true },
  { source: "/es/countries/venezuela", destination: "/es/paises/venezuela", permanent: true },
  { source: "/en/paises/venezuela", destination: "/en/countries/venezuela", permanent: true },

  { source: "/en/destinations/colombia", destination: "/en/countries/colombia", permanent: true },
  { source: "/es/countries/colombia", destination: "/es/paises/colombia", permanent: true },
  { source: "/en/paises/colombia", destination: "/en/countries/colombia", permanent: true },

  { source: "/en/destinations/costa-rica", destination: "/en/countries/costa-rica", permanent: true },
  { source: "/es/countries/costa-rica", destination: "/es/paises/costa-rica", permanent: true },
  { source: "/en/paises/costa-rica", destination: "/en/countries/costa-rica", permanent: true },

  { source: "/es/how-it-works", destination: "/es/como-funciona", permanent: true },
  { source: "/en/como-funciona", destination: "/en/how-it-works", permanent: true },

  { source: "/en/frequently-asked-questions", destination: "/en/faq", permanent: true },
  { source: "/es/faq", destination: "/es/preguntas-frecuentes", permanent: true },
  { source: "/en/preguntas-frecuentes", destination: "/en/faq", permanent: true },

  { source: "/es/get-a-quote", destination: "/es/cotizar", permanent: true },
  { source: "/en/cotizar", destination: "/en/get-a-quote", permanent: true },

  { source: "/es/contact", destination: "/es/contacto", permanent: true },
  { source: "/en/contacto", destination: "/en/contact", permanent: true },

  { source: "/es/registro-casillero", destination: "/es/registro", permanent: true },
  { source: "/en/mailbox-registration", destination: "/en/register", permanent: true },
  { source: "/es/register", destination: "/es/registro", permanent: true },
  { source: "/en/registro", destination: "/en/register", permanent: true },

  { source: "/es/carga-aerea", destination: "/es/servicios/carga-aerea", permanent: true },
  { source: "/es/services/air-freight", destination: "/es/servicios/carga-aerea", permanent: true },
  { source: "/en/servicios/carga-aerea", destination: "/en/services/air-freight", permanent: true },

  { source: "/es/carga-maritima", destination: "/es/servicios/carga-maritima", permanent: true },
  { source: "/es/services/ocean-freight", destination: "/es/servicios/carga-maritima", permanent: true },
  { source: "/en/servicios/carga-maritima", destination: "/en/services/ocean-freight", permanent: true },

  { source: "/es/puerta-a-puerta", destination: "/es/servicios/puerta-a-puerta", permanent: true },
  { source: "/es/services/door-to-door", destination: "/es/servicios/puerta-a-puerta", permanent: true },
  { source: "/en/servicios/puerta-a-puerta", destination: "/en/services/door-to-door", permanent: true },

  { source: "/es/casillero", destination: "/es/servicios/casillero", permanent: true },
  { source: "/es/servicios/casillero-miami", destination: "/es/servicios/casillero", permanent: true },
  { source: "/en/services/miami-mailbox", destination: "/en/services/mailbox", permanent: true },
  { source: "/es/services/mailbox", destination: "/es/servicios/casillero", permanent: true },
  { source: "/en/servicios/casillero", destination: "/en/services/mailbox", permanent: true },

  {
    source: "/es/servicios/consolidacion-almacen",
    destination: "/es/servicios/consolidacion-y-almacen",
    permanent: true,
  },
  {
    source: "/en/services/consolidation-warehousing",
    destination: "/en/services/consolidation-and-storage",
    permanent: true,
  },
  {
    source: "/es/services/consolidation-and-storage",
    destination: "/es/servicios/consolidacion-y-almacen",
    permanent: true,
  },
  {
    source: "/en/servicios/consolidacion-y-almacen",
    destination: "/en/services/consolidation-and-storage",
    permanent: true,
  },

  {
    source: "/es/servicios/carga-terrestre-estados-unidos",
    destination: "/es/servicios/carga-terrestre",
    permanent: true,
  },
  {
    source: "/en/services/us-ground-freight",
    destination: "/en/services/domestic-ground-freight",
    permanent: true,
  },
  {
    source: "/es/services/domestic-ground-freight",
    destination: "/es/servicios/carga-terrestre",
    permanent: true,
  },
  {
    source: "/en/servicios/carga-terrestre",
    destination: "/en/services/domestic-ground-freight",
    permanent: true,
  },

  { source: "/es/personal-shopper", destination: "/es/servicios/personal-shopper", permanent: true },
  { source: "/en/personal-shopper", destination: "/en/services/personal-shopper", permanent: true },

  { source: "/en/politica-de-privacidad", destination: "/en/privacy-policy", permanent: true },
  { source: "/es/privacy-policy", destination: "/es/politica-de-privacidad", permanent: true },

  { source: "/en/terminos-y-condiciones", destination: "/en/terms-and-conditions", permanent: true },
  { source: "/es/terms-and-conditions", destination: "/es/terminos-y-condiciones", permanent: true },
];
