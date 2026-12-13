import { isDemoRoute } from "@/lib/demo-routes";
import { Box, Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { homeHref, resolveNavHref, registrationHref } from "@/content/navigation";
import { countryItems } from "@/content/home";
import { bmColors } from "@/theme/theme";
import Logo from "@/components/ui/Logo";

interface SiteFooterProps {
  locale: AppLocale;
}

/**
 * Footer. Server Component -- static content only, no interactivity.
 * Unresolved prototype fields (help.link2/link3, contact.info) are
 * intentionally omitted rather than shown as an internal placeholder note
 * in public UI, per the content publication rules.
 */
export default async function SiteFooter({ locale }: SiteFooterProps) {
  const t = await getTranslations();

  const linkSx = {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    fontSize: "0.75rem",
    color: "rgba(255,255,255,0.85)",
    textDecoration: "none",
    "&:hover": { color: bmColors.white },
  };

  const headingSx = {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    fontWeight: 600,
    fontSize: "0.875rem",
    color: bmColors.white,
  };

  return (
    <Box component="footer" sx={{ bgcolor: { xs: bmColors.primary900, md: bmColors.primary800 }, borderRadius: "8px 8px 0 0", pt: 3, pb: 3 }}>
      <Box sx={{ width: "100%", maxWidth: 1440, marginInline: "auto", boxSizing: "border-box", px: { xs: 2, sm: 3, md: 5 } }}>
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Box component="a" href={homeHref(locale)} aria-label="BM Envíos" sx={{ display: "flex" }}>
            <Logo />
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              width: "100%",
              maxWidth: 700,
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 3,
            }}
          >
            <Stack spacing={1}>
              <Typography sx={headingSx}>{t("footer.services.heading")}</Typography>
              <Typography component="a" href={resolveNavHref("services", locale)} sx={linkSx}>
                {t("footer.services.shipping")}
              </Typography>
              <Typography component="a" href={registrationHref(locale)} sx={linkSx}>
                {t("footer.services.mailbox")}
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography sx={headingSx}>{t("footer.help.heading")}</Typography>
              <Typography component="a" href={resolveNavHref("faq", locale)} sx={linkSx}>
                {t("footer.help.faq")}
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography sx={headingSx}>{t("footer.destinations.heading")}</Typography>
              {countryItems.filter(({ routeKey }) => isDemoRoute(routeKey)).map((country) => (
                <Typography key={country.id} component="a" href={resolveNavHref(country.routeKey, locale)} sx={linkSx}>
                  {country.name}
                </Typography>
              ))}
            </Stack>

            <Stack spacing={1}>
              <Typography sx={headingSx}>{t("footer.company.heading")}</Typography>
              <Typography component="a" href={resolveNavHref("about", locale)} sx={linkSx}>
                {t("navigation.about")}
              </Typography>
            </Stack>
          </Box>

          <Box sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", gap: 1, textAlign: "center" }}>
            <Box>
              <Typography component="a" href={resolveNavHref("services", locale)} sx={linkSx}>
                {t("navigation.services")}
              </Typography>
              {" · "}
              <Typography component="a" href={resolveNavHref("countries", locale)} sx={linkSx}>
                {t("navigation.countries")}
              </Typography>
              {" · "}
              <Typography component="a" href={resolveNavHref("about", locale)} sx={linkSx}>
                {t("navigation.about")}
              </Typography>
            </Box>
            <Box>
              <Typography component="a" href={resolveNavHref("faq", locale)} sx={linkSx}>
                {t("navigation.faq")}
              </Typography>
              {" · "}
              <Typography component="a" href={resolveNavHref("contact", locale)} sx={linkSx}>
                {t("navigation.contact")}
              </Typography>
            </Box>
          </Box>

          <Typography sx={{ fontWeight: 600, fontSize: "0.75rem", color: bmColors.footerTagline, textAlign: "center", maxWidth: 400 }}>
            {t("footer.tagline")}
          </Typography>

          <Typography sx={{ fontSize: "0.75rem", color: bmColors.white, textAlign: "center", maxWidth: 560 }}>
            {t("footer.legal")}
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}
