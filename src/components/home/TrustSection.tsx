import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { trustPoints } from "@/content/home";
import { bmColors } from "@/theme/theme";

/**
 * Trust / value-proposition section. Not present as
 * a distinct block in the prototype's HomePage -- added here to satisfy
 * the Home slice contract using only neutral, non-fabricated copy already
 * consistent with the approved message catalog (no invented rates,
 * timelines, or claims).
 */
export default async function TrustSection() {
  const t = await getTranslations();

  return (
    <Box component="section" aria-labelledby="trust-heading">
      <Typography
        id="trust-heading"
        component="h2"
        sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: "1.625rem", color: bmColors.slate950, textAlign: "center", mb: { xs: 3, md: "50px" } }}
      >
        {t("trust.heading")}
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: { xs: 3, md: "50px" } }}>
        {trustPoints.map((point) => (
          <Box key={point.id} sx={{ p: 3, borderRadius: "12px", border: `1px solid ${bmColors.slate200}` }}>
            <Typography sx={{ fontWeight: 700, fontSize: "1.125rem", color: bmColors.slate950, mb: 1 }}>
              {t(`trust.${point.id}.title`)}
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: bmColors.slate600 }}>{t(`trust.${point.id}.body`)}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
