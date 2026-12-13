import { Box, Chip, Typography } from "@mui/material";
import type { AppLocale } from "@/i18n/routing";
import PageContainer from "@/components/ui/PageContainer";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import { resolveNavHref } from "@/content/navigation";
import { bmColors } from "@/theme/theme";
import type { LegalPageDefinition } from "@/lib/page-registry";

interface LegalTemplateProps {
  locale: AppLocale;
  page: LegalPageDefinition;
}

/**
 * Legal template: one reusable template family shared by the
 * privacy and terms portfolio-demo notice pages. Composition:
 * breadcrumb -> portfolio-demo label + one H1 -> concise
 * intro -> short H2 sections -> cross-link to the other legal notice.
 * Server Component; no `component="main"` (the layout owns the sole
 * <main id="main-content">).
 */
export default function LegalTemplate({ locale, page }: LegalTemplateProps) {
  const crossLinkHref = resolveNavHref(page.crossLinkRouteKey, locale);

  return (
    <Box>
      <Breadcrumbs locale={locale} items={page.breadcrumb} />
      <PageContainer>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: { xs: 4, md: "50px" }, maxWidth: 860 }}>
          <Chip
            label={page.portfolioLabel}
            sx={{ alignSelf: "flex-start", bgcolor: bmColors.primary800, color: bmColors.white, fontWeight: 600 }}
          />
          <Typography component="h1" sx={{ fontWeight: 700, fontSize: { xs: "1.75rem", md: "2.25rem" }, color: bmColors.slate950 }}>
            {page.title}
          </Typography>
          <Typography sx={{ color: bmColors.slate600, fontSize: "1rem", lineHeight: 1.7 }}>{page.intro}</Typography>

          {page.sections.map((section, index) => (
            <Box key={index} sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: "1.25rem", color: bmColors.slate950 }}>
                {section.heading}
              </Typography>
              {section.paragraphs.map((paragraph, pIndex) => (
                <Typography key={pIndex} sx={{ color: bmColors.slate600, fontSize: "0.9375rem", lineHeight: 1.7 }}>
                  {paragraph}
                </Typography>
              ))}
            </Box>
          ))}

          <Typography
            component="a"
            href={crossLinkHref}
            sx={{ color: bmColors.primary800, fontWeight: 600, fontSize: "0.9375rem", textDecoration: "underline", mt: 1 }}
          >
            {page.crossLinkLabel}
          </Typography>
        </Box>
      </PageContainer>
      <Box sx={{ height: { xs: 40, md: "50px" } }} />
    </Box>
  );
}
