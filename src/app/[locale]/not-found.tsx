import { getLocale, getTranslations } from "next-intl/server";
import { Box, Button, Typography } from "@mui/material";
import PageContainer from "@/components/ui/PageContainer";
import { homeHref } from "@/content/navigation";
import type { AppLocale } from "@/i18n/routing";

/**
 * Locale-scoped 404. Next.js renders this for any unmatched path under
 * /[locale]/**, and for an invalid locale segment via notFound() in the
 * root layout -- both cases return a real HTTP 404 status.
 *
 * Uses a plain <a href> (not the next-intl `Link` component reference)
 * because a Server Component cannot pass a function/component reference as
 * a prop into a Client Component (MUI's `Button`) across the RSC boundary.
 */
export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");
  const locale = (await getLocale()) as AppLocale;

  return (
    <PageContainer sx={{ py: { xs: 8, md: 12 }, textAlign: "center" }}>
      <Typography component="h1" variant="h1" sx={{ fontSize: { xs: "2rem", md: "2.625rem" }, mb: 2 }}>
        {t("title")}
      </Typography>
      <Typography sx={{ mb: 4, color: "text.secondary" }}>{t("body")}</Typography>
      <Box>
        <Button component="a" href={homeHref(locale)} variant="contained">
          {t("backHome")}
        </Button>
      </Box>
    </PageContainer>
  );
}
