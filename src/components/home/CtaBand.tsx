import { Box, Button, Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { quoteHref, registrationHref } from "@/content/navigation";
import { bmColors } from "@/theme/theme";

export default async function CtaBand({ locale }: { locale: AppLocale }) {
  const t = await getTranslations();

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
        minHeight: 180,
        background: `linear-gradient(100deg, ${bmColors.primary900} 0%, ${bmColors.primary800} 100%)`,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        gap: 3,
        px: { xs: 3, md: 5 },
        py: { xs: 4, md: 4 },
      }}
    >
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography component="h2" sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: { xs: "1.375rem", md: "1.75rem" }, color: bmColors.white, mb: 2 }}>
          {t("ctaBand.heading")}
        </Typography>
        <Typography sx={{ fontSize: "0.9375rem", color: bmColors.white }}>{t("ctaBand.body")}</Typography>
      </Box>

      <Stack spacing={2} sx={{ flexShrink: 0, width: { xs: "100%", md: 220 } }}>
        <Button
          component="a"
          href={quoteHref(locale)}
          fullWidth
          sx={{ bgcolor: bmColors.white, color: bmColors.primary800, fontWeight: 600, fontSize: "0.875rem", borderRadius: 999, minHeight: 48, "&:hover": { bgcolor: bmColors.slate50 } }}
        >
          {t("actions.quoteMyShipment")}
        </Button>
        <Button
          component="a"
          href={registrationHref(locale)}
          fullWidth
          sx={{ bgcolor: bmColors.white, color: bmColors.primary800, fontWeight: 600, fontSize: "0.875rem", borderRadius: 999, minHeight: 48, "&:hover": { bgcolor: bmColors.slate50 } }}
        >
          {t("actions.createMailbox")}
        </Button>
      </Stack>
    </Box>
  );
}
