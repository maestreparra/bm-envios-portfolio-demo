import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/routing";
import { resolveNavHref } from "@/content/navigation";
import PageContainer from "@/components/ui/PageContainer";
import { bmColors } from "@/theme/theme";
import type { BreadcrumbCrumb } from "@/lib/page-registry";

interface BreadcrumbsProps {
  locale: AppLocale;
  items: readonly BreadcrumbCrumb[];
}

/**
 * Shared, semantic breadcrumb trail: a labelled <nav> wrapping an ordered
 * list, with the current page marked via aria-current="page". Used by the
 * Process and FAQ core-page templates, and by every service-detail,
 * country-detail, conversion, and legal page.
 */
export default function Breadcrumbs({ locale, items }: BreadcrumbsProps) {
  const t = useTranslations();

  return (
    <PageContainer sx={{ pt: { xs: 2, md: 3 } }}>
      <Box component="nav" aria-label={t("breadcrumbs.ariaLabel")}>
        <Box
          component="ol"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            listStyle: "none",
            m: 0,
            p: 0,
            flexWrap: "wrap",
            "& li:not(:first-of-type)::before": {
              content: '"/"',
              display: "inline-block",
              mr: 1,
              color: bmColors.slate500,
              fontSize: "0.75rem",
            },
          }}
        >
          {items.map((crumb) => (
            <Box component="li" key={crumb.labelKey} aria-current={crumb.current ? "page" : undefined} sx={{ display: "flex", alignItems: "center" }}>
              {crumb.current || !crumb.routeKey ? (
                <Typography sx={{ fontWeight: 600, fontSize: "0.8125rem", color: bmColors.slate950 }}>{t(crumb.labelKey)}</Typography>
              ) : (
                <Typography
                  component="a"
                  href={resolveNavHref(crumb.routeKey, locale)}
                  sx={{
                    fontSize: "0.8125rem",
                    color: bmColors.slate600,
                    textDecoration: "none",
                    "&:hover": { color: bmColors.primary800 },
                    "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: 2, borderRadius: 1 },
                  }}
                >
                  {t(crumb.labelKey)}
                </Typography>
              )}
            </Box>
          ))}
        </Box>
      </Box>
    </PageContainer>
  );
}
