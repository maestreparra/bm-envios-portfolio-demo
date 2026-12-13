import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import { buildLocalizedMetadata } from "@/lib/metadata";
import { pageRegistry } from "@/content/pages";
import { canonicalRoutes } from "@/lib/routes";
import { resolvePageByPath } from "@/lib/page-registry";
import EditorialTemplate from "@/components/templates/EditorialTemplate";
import HubTemplate from "@/components/templates/HubTemplate";
import ProcessTemplate from "@/components/templates/ProcessTemplate";
import FaqTemplate from "@/components/templates/FaqTemplate";
import ServiceDetailTemplate from "@/components/templates/ServiceDetailTemplate";
import CountryDetailTemplate from "@/components/templates/CountryDetailTemplate";
import ConversionTemplate from "@/components/templates/ConversionTemplate";
import LegalTemplate from "@/components/templates/LegalTemplate";
import { CONVERSION_ROUTE_KEYS, LEGAL_ROUTE_KEYS } from "@/lib/page-registry";

interface CoreRoutePageProps {
  params: Promise<{ locale: string; segments: string[] }>;
}

/**
 * Single dynamic localized non-Home route boundary shared by the five core
 * routes, ten service/country detail routes, and three conversion + two
 * legal routes: validates the locale, resolves the exact path against the
 * combined typed registry, and calls notFound() for every unknown path.
 */
const ALWAYS_NOINDEX_ROUTE_KEYS = new Set<string>([...CONVERSION_ROUTE_KEYS, ...LEGAL_ROUTE_KEYS]);
function resolvePathFromParams(locale: string, segments: string[]): string {
  return `/${locale}/${segments.join("/")}`;
}

export function generateStaticParams() {
  // Exactly forty localized page params: twenty non-Home route keys x two locales.
  return pageRegistry.flatMap((entry) => {
    const route = canonicalRoutes.find((r) => r.key === entry.routeKey);
    if (!route) return [];
    return routing.locales.map((locale) => {
      const path = route[locale];
      const segments = path.split("/").filter(Boolean).slice(1); // drop the locale segment
      return { locale, segments };
    });
  });
}

export async function generateMetadata({ params }: CoreRoutePageProps): Promise<Metadata> {
  const { locale, segments } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const activeLocale = locale as AppLocale;

  const path = resolvePathFromParams(activeLocale, segments);
  const resolved = resolvePageByPath(pageRegistry, path);
  if (!resolved) notFound();

  const route = canonicalRoutes.find((r) => r.key === resolved.entry.routeKey);
  if (!route) notFound();

  const page = resolved.entry.content[activeLocale];

  return buildLocalizedMetadata({
    locale: activeLocale,
    localizedPaths: { es: route.es, en: route.en },
    title: page.seo.title,
    description: page.seo.description,
    indexing: ALWAYS_NOINDEX_ROUTE_KEYS.has(resolved.entry.routeKey) ? "always-noindex" : "site-default",
  });
}

export default async function CoreRoutePage({ params }: CoreRoutePageProps) {
  const { locale, segments } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const activeLocale = locale as AppLocale;
  setRequestLocale(activeLocale);

  const path = resolvePathFromParams(activeLocale, segments);
  const resolved = resolvePageByPath(pageRegistry, path);
  if (!resolved) notFound();

  const { entry } = resolved;

  // Switch on the discriminant first so TypeScript narrows `entry` (and thus
  // `entry.content[activeLocale]`) to the exact shape each template
  // expects -- no `any`, no unchecked cast.
  switch (entry.template) {
    case "editorial":
      return <EditorialTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    case "hub":
      return <HubTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    case "process":
      return <ProcessTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    case "faq":
      return <FaqTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    case "serviceDetail":
      return <ServiceDetailTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    case "countryDetail":
      return <CountryDetailTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    case "conversion":
      return <ConversionTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    case "legal":
      return <LegalTemplate locale={activeLocale} page={entry.content[activeLocale]} />;
    default:
      notFound();
  }
}
