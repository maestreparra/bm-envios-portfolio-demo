import { useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/routing";
import { canonicalRoutes } from "@/lib/routes";
import { SITE_ORIGIN } from "@/config/site";
import type { DetailBreadcrumbCrumb } from "@/lib/page-registry";

interface BreadcrumbStructuredDataProps {
  locale: AppLocale;
  /** The same three-item breadcrumb array rendered visually by `Breadcrumbs`. */
  items: readonly [DetailBreadcrumbCrumb, DetailBreadcrumbCrumb, DetailBreadcrumbCrumb];
}

/**
 * Serialize a JSON-LD-safe value for injection into a `<script>` element.
 * `JSON.stringify` alone can emit a literal `</script>` sequence (e.g. if a
 * future breadcrumb label ever contained that text), which would terminate
 * the script tag early and let the remainder be parsed as HTML. Escaping
 * every `<` as `<` prevents that while producing output that is still
 * valid JSON -- `<` decodes back to `<` on `JSON.parse`, so the payload
 * round-trips exactly. No sanitizer or new dependency is needed because the
 * only untrusted-shaped input here is plain string content, never markup.
 */
export function safeJsonLdStringify(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/**
 * One safe, static `BreadcrumbList` JSON-LD object per detail page: exactly
 * three items, each with the real canonical absolute URL for its locale,
 * resolved through the typed route table -- never a hand-built path. No
 * Service/Offer/Product/LocalBusiness/rating/availability structured data
 * is added here or anywhere else in the application.
 */
export default function BreadcrumbStructuredData({ locale, items }: BreadcrumbStructuredDataProps) {
  const t = useTranslations();

  const itemListElement = items.map((crumb, index) => {
    const route = canonicalRoutes.find((r) => r.key === crumb.routeKey);
    const path = route ? route[locale] : "";
    return {
      "@type": "ListItem",
      position: index + 1,
      name: t(crumb.labelKey),
      item: `${SITE_ORIGIN}${path}`,
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };

  // Static, non-user-controlled JSON-LD, safely serialized (see
  // safeJsonLdStringify above) before injection.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(jsonLd) }} />;
}
