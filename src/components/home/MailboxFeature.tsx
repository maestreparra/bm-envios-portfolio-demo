import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { registrationHref } from "@/content/navigation";
import { bmColors } from "@/theme/theme";

// Reuses the same approved ocean-freight photo the prototype uses as this
// band's background, with the brand gradient as a scrim.
export default async function MailboxFeature({ locale }: { locale: AppLocale }) {
  const t = await getTranslations();

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
        minHeight: 192,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        gap: 3,
        px: { xs: 3, md: 6 },
        py: { xs: 4, md: 5 },
      }}
    >
      <Box sx={{ position: "absolute", inset: 0 }}>
        <Image src="/images/service-ocean-freight.webp" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
      </Box>
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(100deg, ${bmColors.primary800}e6 0%, ${bmColors.primary600}cc 100%)`,
        }}
      />

      <Box sx={{ position: "relative", flex: 1, minWidth: 0 }}>
        <Typography component="h2" sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: { xs: "1.5rem", md: "1.875rem" }, color: bmColors.white, mb: 2 }}>
          {t("mailbox.heading")}
        </Typography>
        <Typography sx={{ fontSize: "1rem", color: bmColors.white, mb: 1 }}>{t("mailbox.body")}</Typography>
        <Typography sx={{ fontSize: "0.8125rem", color: bmColors.white }}>{t("mailbox.note")}</Typography>
      </Box>

      <Button
        component="a"
        href={registrationHref(locale)}
        sx={{
          position: "relative",
          bgcolor: bmColors.white,
          color: bmColors.primary800,
          fontWeight: 600,
          fontSize: "0.9375rem",
          borderRadius: "12px",
          px: 2.5,
          minHeight: 48,
          minWidth: 220,
          flexShrink: 0,
          "&:hover": { bgcolor: bmColors.slate50 },
        }}
      >
        {t("actions.createMailbox")}
      </Button>
    </Box>
  );
}
