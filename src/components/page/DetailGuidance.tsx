import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { bmColors } from "@/theme/theme";
import type { DetailGuidanceContent } from "@/lib/page-registry";

interface DetailGuidanceProps {
  content: DetailGuidanceContent;
}

/**
 * Shared detail-page primitive: guidance panel with one meaningful image,
 * one lead, two explanatory paragraphs, and a neutral confirmation note.
 * The note replaces the protected prototype's internal "pending
 * conditions" placeholder box with portfolio-safe copy -- it
 * never states a rate, schedule, or operational guarantee.
 */
export default function DetailGuidance({ content }: DetailGuidanceProps) {
  const { heading, lead, paragraphs, image, note } = content;

  return (
    <Box component="section" sx={{ bgcolor: bmColors.slate50, borderRadius: "12px", overflow: "hidden", p: { xs: 3, md: 6 } }}>
      <Typography
        component="h2"
        sx={{
          fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
          fontWeight: 700,
          fontSize: { xs: "1.5rem", md: "2rem" },
          lineHeight: "40px",
          color: bmColors.slate950,
          mb: 3,
        }}
      >
        {heading}
      </Typography>
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: { xs: 3, md: 6 }, alignItems: "flex-start" }}>
        <Box sx={{ flex: 1, minWidth: 0, height: { xs: 240, md: 380 }, borderRadius: "12px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2.5 }}>
          <Typography sx={{ fontWeight: 600, fontSize: { xs: "1rem", md: "1.25rem" }, lineHeight: "30px", color: bmColors.slate950 }}>
            {lead}
          </Typography>
          {paragraphs.map((paragraph) => (
            <Typography key={paragraph} sx={{ fontSize: "1rem", lineHeight: "26px", color: bmColors.slate600 }}>
              {paragraph}
            </Typography>
          ))}
          <Box sx={{ bgcolor: "#f1f5f9", borderRadius: "12px", p: 2 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", lineHeight: "20px", color: bmColors.slate950, mb: 1 }}>
              {note.title}
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", lineHeight: "22px", color: bmColors.slate950 }}>{note.body}</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
