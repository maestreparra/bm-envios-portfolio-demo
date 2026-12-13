import { isDemoRoute } from "@/lib/demo-routes";
import { Box, Card, CardActionArea, CardContent, Typography } from "@mui/material";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { countryItems } from "@/content/home";
import { resolveNavHref } from "@/content/navigation";
import { bmColors } from "@/theme/theme";

// Approved country card photography, copied and
// optimized from the protected Direction A reference into public/images.
const cardImage: Record<string, string> = {
  venezuela: "/images/country-venezuela.webp",
  colombia: "/images/country-colombia.webp",
  "costa-rica": "/images/country-costa-rica.webp",
};

export default async function CountryGrid({ locale }: { locale: AppLocale }) {
  const t = await getTranslations();

  return (
    <Box component="section">
      {/* Mobile: chip list */}
      <Box sx={{ display: { xs: "flex", sm: "none" }, flexDirection: "column", gap: 1.5 }}>
        {countryItems.filter(({ routeKey }) => isDemoRoute(routeKey)).map((country) => (
          <Box
            key={country.id}
            component="a"
            href={resolveNavHref(country.routeKey, locale)}
            sx={{
              display: "flex",
              alignItems: "center",
              px: 2,
              height: 52,
              bgcolor: "#f1f5f9",
              borderRadius: 1,
              textDecoration: "none",
              "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: 2 },
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: "1rem", color: bmColors.slate950 }}>{country.name}</Typography>
          </Box>
        ))}
      </Box>

      {/* Tablet/desktop: card grid */}
      <Box sx={{ display: { xs: "none", sm: "grid" }, gridTemplateColumns: "1fr 1fr 1fr", gap: { sm: 2, md: "50px" } }}>
        {countryItems.filter(({ routeKey }) => isDemoRoute(routeKey)).map((country) => (
          <Card key={country.id}>
            <CardActionArea component="a" href={resolveNavHref(country.routeKey, locale)}>
              <Box sx={{ position: "relative", height: 140, borderRadius: "8px 8px 0 0", overflow: "hidden" }}>
                <Image
                  src={cardImage[country.id]!}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 33vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </Box>
              <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2, p: 3 }}>
                <Typography variant="h4" sx={{ color: bmColors.slate950 }}>
                  {country.name}
                </Typography>
                <Typography variant="body2" sx={{ color: bmColors.slate800 }}>
                  {t(`countries.${country.id}.description`)}
                </Typography>
                <Typography variant="caption" sx={{ color: bmColors.slate800 }}>
                  {t(`countries.${country.id}.note`)}
                </Typography>
                <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: bmColors.primary800 }}>{t("actions.seeDestination")}</Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
