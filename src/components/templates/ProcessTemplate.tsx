import { Box } from "@mui/material";
import type { AppLocale } from "@/i18n/routing";
import PageContainer from "@/components/ui/PageContainer";
import PageHero from "@/components/page/PageHero";
import PageCtaBand from "@/components/page/PageCtaBand";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import { renderSection } from "./sectionRenderer";
import type { CorePageDefinition } from "@/lib/page-registry";

interface ProcessTemplateProps {
  locale: AppLocale;
  page: CorePageDefinition;
}

/**
 * Process template (How It Works): breadcrumb + hero + ordered process
 * representation + related topics + CTA. No transit-time, price, schedule,
 * or customs-outcome claims. Server Component.
 */
export default function ProcessTemplate({ locale, page }: ProcessTemplateProps) {
  return (
    <Box>
      {/* No component="main" here: src/app/[locale]/layout.tsx already owns
          the document's sole <main id="main-content">. */}
      {page.breadcrumb && <Breadcrumbs locale={locale} items={page.breadcrumb} />}
      <PageHero locale={locale} content={page.hero} />
      <PageContainer>
        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 4, md: "50px" }, mt: { xs: 4, md: "50px" } }}>
          {page.sections.map((section, index) => renderSection(section, locale, `${page.routeKey}-section-${index}`))}
          {page.cta && <PageCtaBand locale={locale} cta={page.cta} />}
        </Box>
      </PageContainer>
      <Box sx={{ height: { xs: 40, md: "50px" } }} />
    </Box>
  );
}
