import { defineRouting } from "next-intl/routing";

/**
 * Locale routing contract:
 * - supported locales: es, en
 * - default locale: es
 * - locale prefix is always present in the URL
 * - locale detection from Accept-Language/cookie is disabled for root
 *   routing so the server never silently serves English at "/".
 */
export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "always",
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
