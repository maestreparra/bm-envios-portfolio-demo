import type { Metadata } from "next";
import { Box } from "@mui/material";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing, type AppLocale } from "@/i18n/routing";
import { buildLocalizedMetadata, organizationJsonLd } from "@/lib/metadata";
import PageContainer from "@/components/ui/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Hero from "@/components/home/Hero";
import StoreLogoStrip from "@/components/home/StoreLogoStrip";
import TrustSection from "@/components/home/TrustSection";
import ServiceGrid from "@/components/home/ServiceGrid";
import CountryGrid from "@/components/home/CountryGrid";
import ProcessSteps from "@/components/home/ProcessSteps";
import MailboxFeature from "@/components/home/MailboxFeature";
import FaqAccordion from "@/components/home/FaqAccordion";
import CtaBand from "@/components/home/CtaBand";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: AppLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: activeLocale, namespace: "meta.home" });

  return buildLocalizedMetadata({
    locale: activeLocale,
    path: "",
    title: t("title"),
    description: t("description"),
  });
}

/**
 * Home vertical slice. Server Component: every section below is
 * server-rendered by default, with Client Component boundaries only around
 * the actually-interactive pieces (header menu/drawer, language dialog,
 * FAQ accordion) per the server/client architecture rule.
 *
 * Section order maps to Direction A - Narrative Flow (Figma node 43:2):
 * hero -> store logo strip -> trust -> process -> services -> countries ->
 * mailbox -> faq -> cta.
 */
export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const activeLocale: AppLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  setRequestLocale(activeLocale);
  const t = await getTranslations();

  return (
    <Box component="div">
      {/* Static, non-user-controlled JSON-LD -- safe to inject directly. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />

      <Hero locale={activeLocale} />

      <Box sx={{ mt: { xs: 4, md: "50px" } }}>
        <StoreLogoStrip />
      </Box>

      <PageContainer>
        <Box sx={{ mt: { xs: 5, md: "50px" }, display: "flex", flexDirection: "column", gap: { xs: 5, md: "50px" } }}>
          <TrustSection />

          <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 3, md: "32px" } }}>
            <SectionHeading>{t("process.heading")}</SectionHeading>
            <ProcessSteps />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 3, md: "32px" } }}>
            <SectionHeading>{t("services.heading")}</SectionHeading>
            <ServiceGrid locale={activeLocale} />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 3, md: "32px" } }}>
            <SectionHeading>{t("countries.heading")}</SectionHeading>
            <CountryGrid locale={activeLocale} />
          </Box>

          <MailboxFeature locale={activeLocale} />

          <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 3, md: "32px" } }}>
            <SectionHeading>{t("faq.heading")}</SectionHeading>
            <FaqAccordion />
          </Box>

          <CtaBand locale={activeLocale} />
        </Box>
      </PageContainer>

      <Box sx={{ height: { xs: 40, md: "50px" } }} />
    </Box>
  );
}
