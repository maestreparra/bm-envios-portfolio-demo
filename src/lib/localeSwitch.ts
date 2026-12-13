import { canonicalRoutes } from "./routes";
import type { AppLocale } from "@/i18n/routing";

/**
 * Resolve the target URL when switching the active locale, preserving
 * query string and hash fragment. Mirrors the protected
 * prototype's `resolveLocaleSwitchTarget`:
 *   1. If the current pathname matches a known canonical route, navigate to
 *      that route's equivalent path in the target locale (slugs differ per
 *      locale, e.g. /es/paises <-> /en/countries).
 *   2. Otherwise, swap only the /es or /en prefix and keep the rest of the
 *      path (covers not-yet-implemented routes that still carry a locale
 *      prefix).
 */
export function resolveLocaleSwitchTarget(
  pathname: string,
  search: string,
  hash: string,
  nextLocale: AppLocale,
): string {
  const match = canonicalRoutes.find((route) => route.es === pathname || route.en === pathname);

  const basePath = match ? match[nextLocale] : pathname.replace(/^\/(es|en)/, `/${nextLocale}`);

  return `${basePath}${search}${hash}`;
}
