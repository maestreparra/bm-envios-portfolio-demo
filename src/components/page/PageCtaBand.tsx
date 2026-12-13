import { Box, Button, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/routing";
import { resolveNavHref } from "@/content/navigation";
import { bmColors } from "@/theme/theme";
import type { TypedCta } from "@/lib/page-registry";

interface PageCtaBandProps {
  locale: AppLocale;
  cta: TypedCta;
}

/**
 * Shared content primitive: typed copy + route-key actions. Does not imply
 * that a form transmits data -- the CTA targets are the canonical
 * conversion routes (quote, registration), which are demo-only forms that
 * never send or store anything.
 */
export default function PageCtaBand({ locale, cta }: PageCtaBandProps) {
  const t = useTranslations();

  return (
    <Box
      component="section"
      sx={{
        bgcolor: bmColors.primary800,
        borderRadius: "12px",
        p: { xs: 4, md: 6 },
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
      }}
    >
      <Typography component="h2" sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: { xs: "1.375rem", md: "1.75rem" }, color: bmColors.white }}>
        {cta.heading}
      </Typography>
      <Typography sx={{ color: bmColors.white, maxWidth: 560 }}>{cta.body}</Typography>
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, mt: 1 }}>
        <Button
          component="a"
          href={resolveNavHref(cta.primaryAction.routeKey, locale)}
          variant="contained"
          sx={{ bgcolor: bmColors.white, color: bmColors.primary800, "&:hover": { bgcolor: bmColors.slate200 } }}
        >
          {t(cta.primaryAction.labelKey)}
        </Button>
        {cta.secondaryAction && (
          <Button
            component="a"
            href={resolveNavHref(cta.secondaryAction.routeKey, locale)}
            sx={{ color: bmColors.white, border: `1px solid ${bmColors.white}`, "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }}
          >
            {t(cta.secondaryAction.labelKey)}
          </Button>
        )}
      </Box>
    </Box>
  );
}
