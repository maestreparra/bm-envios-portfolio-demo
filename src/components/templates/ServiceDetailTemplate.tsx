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

interface ServiceDetailTemplateProps {
  locale: AppLocale;
  page: DetailPageDefinition;
}

/**
 * Service Detail template: one reusable template family shared
 * by all seven service-detail route keys. Breadcrumb + hero + guidance panel
 * + three-card info grid + three-step process + CTA. Server Component -- no
 * new Client Component boundary. No `component="main"` here:
 * src/app/[locale]/layout.tsx already owns the document's sole
 * <main id="main-content">.
 */
export default function ServiceDetailTemplate({ locale, page }: ServiceDetailTemplateProps) {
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
