import { Box } from "@mui/material";
import type { AppLocale } from "@/i18n/routing";
import PageContainer from "@/components/ui/PageContainer";
import PageHero from "@/components/page/PageHero";
import PageCtaBand from "@/components/page/PageCtaBand";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import DetailGuidance from "@/components/page/DetailGuidance";
import DetailInfoGrid from "@/components/page/DetailInfoGrid";
import DetailProcess from "@/components/page/DetailProcess";
import BreadcrumbStructuredData from "@/components/page/BreadcrumbStructuredData";
import type { DetailPageDefinition } from "@/lib/page-registry";

interface CountryDetailTemplateProps {
  locale: AppLocale;
  page: DetailPageDefinition;
}

/**
 * Country Detail template: one reusable template family shared by
 * all three country-detail route keys (Venezuela, Colombia, Costa Rica).
 * Same composition contract as ServiceDetailTemplate (breadcrumb + hero +
 * guidance + info grid + process + CTA) via the same shared primitives --
 * country pages never claim a specific service is active in that country;
 * copy stays neutral and directs the user to request confirmation. Server
 * Component; no `component="main"` (the layout owns the sole
 * <main id="main-content">).
 */
export default function CountryDetailTemplate({ locale, page }: CountryDetailTemplateProps) {
  return (
    <Box>
      <BreadcrumbStructuredData locale={locale} items={page.breadcrumb} />
      <Breadcrumbs locale={locale} items={page.breadcrumb} />
      <PageHero locale={locale} content={page.hero} />
      <PageContainer>
        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 4, md: "50px" }, mt: { xs: 4, md: "50px" } }}>
          <DetailGuidance content={page.guidance} />
          <DetailInfoGrid content={page.infoGrid} />
          <DetailProcess content={page.process} />
          <PageCtaBand locale={locale} cta={page.cta} />
        </Box>
      </PageContainer>
      <Box sx={{ height: { xs: 40, md: "50px" } }} />
    </Box>
  );
}
