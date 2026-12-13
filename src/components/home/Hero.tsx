import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { quoteHref, registrationHref } from "@/content/navigation";
import PageContainer from "@/components/ui/PageContainer";
import { bmColors } from "@/theme/theme";

/**
 * Hero, mapped to Direction A - Narrative Flow (Figma node 43:2). Restores
 * the approved responsive hero photography using the
 * minimum required raster assets copied and optimized into
 * `public/images/hero-{mobile,tablet,desktop}.webp` from the protected
 * prototype's Direction A / responsive reference exports, with the brand
 * gradient kept as a scrim over the photo for text contrast.
 */
export default async function Hero({ locale }: { locale: AppLocale }) {
  const t = await getTranslations();

  return (
    <PageContainer sx={{ pt: { xs: 3, md: 4 }, pb: 0 }}>
      <Box
        sx={{
          position: "relative",
          minHeight: { xs: 420, md: 460 },
          borderRadius: "16px",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
          px: { xs: 3, sm: 5, md: 7 },
          py: { xs: 4, md: 6 },
        }}
      >
        {/* Art-directed responsive photo: one Image per breakpoint, toggled by display */}
        <Box sx={{ position: "absolute", inset: 0, display: { xs: "block", sm: "none" } }}>
          <Image src="/images/hero-mobile.webp" alt="" fill sizes="100vw" priority style={{ objectFit: "cover" }} />
        </Box>
        <Box sx={{ position: "absolute", inset: 0, display: { xs: "none", sm: "block", md: "none" } }}>
          <Image src="/images/hero-tablet.webp" alt="" fill sizes="100vw" priority style={{ objectFit: "cover" }} />
        </Box>
        <Box sx={{ position: "absolute", inset: 0, display: { xs: "none", md: "block" } }}>
          <Image src="/images/hero-desktop.webp" alt="" fill sizes="100vw" priority style={{ objectFit: "cover" }} />
        </Box>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(120deg, ${bmColors.primary900}e6 0%, ${bmColors.primary800}cc 55%, ${bmColors.primary600}99 100%)`,
          }}
        />

        <Box sx={{ position: "relative", maxWidth: { xs: "100%", md: 620 } }}>
          <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: bmColors.white, mb: 2 }}>
            {t("hero.eyebrow")}
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
              fontWeight: 700,
              fontSize: { xs: "1.75rem", md: "2.625rem" },
              color: bmColors.white,
              lineHeight: 1.2,
              mb: 3,
            }}
          >
            {t("hero.heading")}
          </Typography>

          <Typography sx={{ fontSize: { xs: "0.9375rem", md: "1.125rem" }, color: bmColors.white, mb: 4 }}>
            {t("hero.body")}
          </Typography>

          <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
            <Button
              component="a"
              href={quoteHref(locale)}
              sx={{
                bgcolor: bmColors.primary800,
                color: bmColors.white,
                fontWeight: 600,
                fontSize: "0.9375rem",
                borderRadius: { xs: 1, sm: 999 },
                minHeight: 48,
                px: 3,
                width: { xs: "100%", sm: "auto" },
                "&:hover": { bgcolor: bmColors.primary900 },
              }}
            >
              {t("actions.quoteMyShipment")}
            </Button>
            <Button
              component="a"
              href={registrationHref(locale)}
              sx={{
                bgcolor: bmColors.white,
                color: bmColors.primary800,
                fontWeight: 600,
                fontSize: "0.9375rem",
                borderRadius: { xs: 1, sm: 999 },
                minHeight: 48,
                px: 3,
                width: { xs: "100%", sm: "auto" },
                "&:hover": { bgcolor: bmColors.slate50 },
              }}
            >
              {t("actions.createMailbox")}
            </Button>
          </Box>
        </Box>
      </Box>
    </PageContainer>
  );
}
