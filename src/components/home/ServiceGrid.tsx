import { isDemoRoute } from "@/lib/demo-routes";
import { Box, Card, CardActionArea, CardContent, Typography } from "@mui/material";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { serviceItems } from "@/content/home";
import { resolveNavHref } from "@/content/navigation";
import { bmColors } from "@/theme/theme";

// Approved service card photography, copied and
// optimized from the protected Direction A reference into public/images.
const cardImage: Record<string, string> = {
  air: "/images/service-air-freight.webp",
  ocean: "/images/service-ocean-freight.webp",
  door: "/images/service-door-to-door.webp",
};

export default async function ServiceGrid({ locale }: { locale: AppLocale }) {
  const t = await getTranslations();

  return (
    <Box
      component="section"
      sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: { xs: 3, md: "50px" } }}
    >
      {serviceItems.filter(({ routeKey }) => isDemoRoute(routeKey)).map((service) => (
        <Card key={service.id} sx={{ display: "flex", flexDirection: "column" }}>
          <CardActionArea component="a" href={resolveNavHref(service.routeKey, locale)} sx={{ flexGrow: 1 }}>
            <Box sx={{ position: "relative", height: 150, borderRadius: "8px 8px 0 0", overflow: "hidden" }}>
              <Image
                src={cardImage[service.id]!}
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <CardContent sx={{ pt: 2, pb: 3, px: 3, display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Typography variant="h5" sx={{ color: bmColors.slate950 }}>
                {t(`services.${service.id}.title`)}
              </Typography>
              <Typography variant="body2" sx={{ color: bmColors.slate800 }}>
                {t(`services.${service.id}.description`)}
              </Typography>
              {/* primary800, not primary500: primary500 on white is 4.09:1 at
                  caption size, below the 4.5:1 AA minimum for small text. */}
              <Typography variant="caption" sx={{ color: bmColors.primary800 }}>
                {t(`services.${service.id}.note`)}
              </Typography>
              <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: bmColors.primary800 }}>{t("actions.seeService")}</Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
}
