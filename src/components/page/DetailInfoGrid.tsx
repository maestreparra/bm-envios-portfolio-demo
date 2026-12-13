import { Box, Typography } from "@mui/material";
import { bmColors } from "@/theme/theme";
import type { DetailInfoGridContent } from "@/lib/page-registry";

interface DetailInfoGridProps {
  content: DetailInfoGridContent;
}

/**
 * Shared detail-page primitive: the three-card key-information section.
 * A new typed shape -- not `RouteCard`/`RouteCardGrid`,
 * since these cards are plain informational content, not links resolved
 * through a canonical route key.
 */
export default function DetailInfoGrid({ content }: DetailInfoGridProps) {
  const { heading, intro, cards } = content;

  return (
    <Box component="section" sx={{ bgcolor: bmColors.white, borderRadius: "12px", border: `1px solid ${bmColors.slate200}`, p: { xs: 3, md: 6 } }}>
      <Typography
        component="h2"
        sx={{
          fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
          fontWeight: 700,
          fontSize: { xs: "1.5rem", md: "2rem" },
          lineHeight: "40px",
          color: bmColors.slate950,
          mb: 1.5,
        }}
      >
        {heading}
      </Typography>
      <Typography sx={{ fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: "27px", color: bmColors.slate600, mb: 3 }}>{intro}</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: 3 }}>
        {cards.map((card) => (
          <Box key={card.title} sx={{ bgcolor: bmColors.white, border: `1px solid ${bmColors.slate200}`, borderRadius: "12px", p: 3 }}>
            <Typography
              component="h3"
              sx={{
                fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: "1.25rem",
                lineHeight: "28px",
                color: bmColors.slate950,
                mb: 1.5,
              }}
            >
              {card.title}
            </Typography>
            <Typography sx={{ fontSize: "0.9375rem", lineHeight: "24px", color: bmColors.slate600 }}>{card.body}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
