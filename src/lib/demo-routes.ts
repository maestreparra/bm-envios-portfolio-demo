import type { CanonicalRouteKey } from "./routes";

const omittedRoutes = new Set<CanonicalRouteKey>([
  "consolidation_storage",
  "domestic_ground_freight",
  "personal_shopper",
  "country_colombia",
  "country_costa_rica",
]);

export function isDemoRoute(key: CanonicalRouteKey): boolean {
  return !omittedRoutes.has(key);
}
