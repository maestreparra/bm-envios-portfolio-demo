/**
 * Site-wide configuration: canonical origin, indexing gate, and business
 * data safe for public disclosure (no invented rates, schedules, or legal
 * claims -- see the content publication rules in the project documentation).
 */

/** Approved canonical production origin. */
export const SITE_ORIGIN = "https://bmenvios.com";

export const SITE_NAME = "BM Envios";

/**
 * Indexing is opt-in via the SITE_INDEXABLE server environment variable.
 * Missing or any value other than the literal string "true" defaults to
 * non-indexable, per the indexing contract.
 */
export function isSiteIndexable(): boolean {
  return false;
}

/**
 * Publicly-safe organization data used for the JSON-LD Organization record.
 * Only fields with verified, non-fabricated values are included.
 */
export const organization = {
  name: "BM Envios",
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/images/logo-wordmark.svg`,
} as const;
