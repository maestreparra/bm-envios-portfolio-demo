import type { Metadata } from "next";
import type { AppLocale } from "@/i18n/routing";
import { SITE_ORIGIN, SITE_NAME, isSiteIndexable, organization } from "@/config/site";

/**
 * Per-page indexing mode:
 * - "site-default" (default, backward compatible with every existing
 *   Home/core/detail call site): governed by the global `SITE_INDEXABLE`
 *   flag.
 * - "always-noindex": forces `{ index: false, follow: false, nocache: true }`
 *   regardless of `SITE_INDEXABLE` -- used by every conversion/legal page.
 */
export type MetadataIndexingMode = "site-default" | "always-noindex";

interface LocalizedMetadataInputLegacy {
  locale: AppLocale;
  /** Path without locale prefix and without leading slash duplication, e.g. "" for Home. */
  path: string;
  localizedPaths?: undefined;
  title: string;
  description: string;
  indexing?: MetadataIndexingMode;
}

interface LocalizedMetadataInputLocalized {
  locale: AppLocale;
  path?: undefined;
  /**
   * Full locale-prefixed canonical path per locale, e.g.
   * { es: "/es/nosotros", en: "/en/about-us" }. Required for any route whose
   * ES/EN slugs differ (i.e. every core/detail/conversion/legal route) --
   * the English URL must never
   * be derived by attaching the Spanish slug to /en or vice versa.
   */
  localizedPaths: { es: string; en: string };
  title: string;
  description: string;
  indexing?: MetadataIndexingMode;
}

type LocalizedMetadataInput = LocalizedMetadataInputLegacy | LocalizedMetadataInputLocalized;

/**
 * Builds server-generated per-locale metadata: canonical URL, reciprocal
 * hreflang alternates (es, en, x-default -> /es), and Open Graph locale
 * data. Indexing is gated by SITE_INDEXABLE (default: false -> noindex).
 *
 * Two call shapes are supported:
 * - `path`: legacy, single shared path applied under both /es and /en
 *   (Home only -- both locales share the same "" path).
 * - `localizedPaths`: the real ES/EN canonical paths, required whenever the
 *   translated slugs differ (every core/detail/conversion/legal route).
 *   This is the preferred shape
 *   going forward.
 */
export function buildLocalizedMetadata(input: LocalizedMetadataInput): Metadata {
  const { locale, title, description } = input;
  let esUrl: string;
  let enUrl: string;

  if (input.localizedPaths) {
    esUrl = `${SITE_ORIGIN}${input.localizedPaths.es}`;
    enUrl = `${SITE_ORIGIN}${input.localizedPaths.en}`;
  } else {
    const cleanPath = input.path ? `/${input.path.replace(/^\/+/, "")}` : "";
    esUrl = `${SITE_ORIGIN}/es${cleanPath}`;
    enUrl = `${SITE_ORIGIN}/en${cleanPath}`;
  }

  const canonical = locale === "es" ? esUrl : enUrl;
  const indexingMode = input.indexing ?? "site-default";
  const indexable = indexingMode === "always-noindex" ? false : isSiteIndexable();

  return {
    title,
    description,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical,
      languages: {
        es: esUrl,
        en: enUrl,
        "x-default": esUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: locale === "es" ? "es_US" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_US",
      type: "website",
    },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
  };
}

/** Organization JSON-LD, using only publicly-safe business data. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organization.name,
    url: organization.url,
    logo: organization.logo,
  };
}
