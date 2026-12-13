import { isDemoRoute } from "@/lib/demo-routes";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/routing";
import { resolveNavHref } from "@/content/navigation";
import { bmColors } from "@/theme/theme";
import type { CardGridSection } from "@/lib/page-registry";

interface RouteCardGridProps {
  locale: AppLocale;
  section: CardGridSection;
}

const variantSx = {
  panel: { bgcolor: bmColors.slate50, borderRadius: "12px", p: { xs: 3, md: 6 } },
  card: { bgcolor: bmColors.white, border: `1px solid ${bmColors.slate200}`, borderRadius: "12px", p: { xs: 3, md: 6 } },
  plain: {},
} as const;

/**
 * Shared content primitive: a grid of typed cards whose links resolve
 * through canonical route keys (never a manually-built string path). Every
 * card's destination is implemented and resolves to a real page.
 */
export default function RouteCardGrid({ locale, section }: RouteCardGridProps) {
  const t = useTranslations();
  const { heading, intro, cards, variant = "plain" } = section;

  return (
    <Box component="section" sx={variantSx[variant]}>
      {heading && (
        <Typography
          component="h2"
          sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: { xs: "1.5rem", md: "2rem" }, lineHeight: "40px", color: bmColors.slate950, mb: intro ? 1.5 : 3 }}
        >
          {heading}
        </Typography>
      )}
      {intro && (
        <Typography sx={{ fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: "27px", color: bmColors.slate600, mb: 3 }}>{intro}</Typography>
      )}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: 3 }}>
        {cards.filter(({ routeKey }) => isDemoRoute(routeKey)).map((card) => (
          <Box
            key={card.routeKey}
            component="a"
            href={resolveNavHref(card.routeKey, locale)}
            sx={{
              bgcolor: bmColors.white,
              border: `1px solid ${bmColors.slate200}`,
              borderRadius: "12px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.08)" },
              "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: 2 },
            }}
          >
            {card.image && (
              <Box sx={{ height: 150, flexShrink: 0, overflow: "hidden", position: "relative" }}>
                <Image src={card.image.src} alt={card.image.alt} fill sizes="(max-width: 600px) 100vw, 33vw" style={{ objectFit: "cover" }} />
              </Box>
            )}
            <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 1.5, flex: 1 }}>
              <Typography component="h3" sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: "1.25rem", color: bmColors.slate950 }}>
                {card.title}
              </Typography>
              <Typography sx={{ fontSize: "0.875rem", color: bmColors.slate800 }}>{card.description}</Typography>
              {/* primary800, not primary500, on white: 0284c7 fails WCAG AA (4.09:1) at this size. */}
              {card.note && <Typography sx={{ fontSize: "0.75rem", color: bmColors.primary800 }}>{card.note}</Typography>}
              <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: bmColors.primary800, mt: "auto" }}>{t(card.actionLabelKey)}</Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
