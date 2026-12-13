import { Box } from "@mui/material";
import type { AppLocale } from "@/i18n/routing";
import PageContainer from "@/components/ui/PageContainer";
import PageHero from "@/components/page/PageHero";
import PageCtaBand from "@/components/page/PageCtaBand";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import FaqAccordion from "@/components/home/FaqAccordion";
import type { CorePageDefinition } from "@/lib/page-registry";

interface FaqTemplateProps {
  locale: AppLocale;
  page: CorePageDefinition;
}

/**
 * Faq template: breadcrumb + hero + full localized FAQ list + CTA. The only
 * core-page template with a Client Component boundary (the generalized
 * `FaqAccordion`, reused/adjusted from Home) -- correct keyboard activation
 * and aria-expanded/aria-controls throughout.
 */
export default function FaqTemplate({ locale, page }: FaqTemplateProps) {
  const faqSection = page.sections.find((section) => section.kind === "faqGroup");

  return (
    <Box>
      {/* No component="main" here: src/app/[locale]/layout.tsx already owns
          the document's sole <main id="main-content">. */}
      {page.breadcrumb && <Breadcrumbs locale={locale} items={page.breadcrumb} />}
      <PageHero locale={locale} content={page.hero} />
      <PageContainer>
        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 4, md: "50px" }, mt: { xs: 4, md: "50px" } }}>
          {faqSection && (
            <Box component="section">
              <FaqAccordion items={faqSection.items.map((item) => ({ id: item.id, question: item.question, answer: item.answer }))} />
            </Box>
          )}
          {page.cta && <PageCtaBand locale={locale} cta={page.cta} />}
        </Box>
      </PageContainer>
      <Box sx={{ height: { xs: 40, md: "50px" } }} />
    </Box>
  );
}
