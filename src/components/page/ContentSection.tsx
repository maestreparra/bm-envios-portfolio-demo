import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { bmColors } from "@/theme/theme";
import type { ProcessSection, TextSection } from "@/lib/page-registry";

const variantSx = {
  panel: { bgcolor: bmColors.slate50, borderRadius: "12px", p: { xs: 3, md: 6 } },
  card: { bgcolor: bmColors.white, border: `1px solid ${bmColors.slate200}`, borderRadius: "12px", p: { xs: 3, md: 6 } },
  plain: {},
} as const;

/**
 * Shared content primitive: a semantic <section>, optional heading and
 * body copy, optional media, with a controlled set of visual variants
 * (panel / card / plain) matching the approved surfaces.
 */
export function TextContentSection({ section }: { section: TextSection }) {
  const { heading, lead, paragraphs, image, variant = "plain" } = section;

  return (
    <Box component="section" sx={variantSx[variant]}>
      {heading && (
        <Typography
          component="h2"
          sx={{
            fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
            fontWeight: 700,
            fontSize: { xs: "1.5rem", md: "2rem" },
            lineHeight: "40px",
            color: bmColors.slate950,
            mb: image || paragraphs.length || lead ? 3 : 0,
          }}
        >
          {heading}
        </Typography>
      )}
      {(image || paragraphs.length > 0 || lead) && (
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: { xs: 3, md: 6 }, alignItems: "flex-start" }}>
          {image && (
            <Box sx={{ flex: 1, minWidth: 0, height: { xs: 240, md: 380 }, borderRadius: "12px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </Box>
          )}
          <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2.5 }}>
            {lead && (
              <Typography sx={{ fontWeight: 600, fontSize: { xs: "1rem", md: "1.25rem" }, lineHeight: "30px", color: bmColors.slate950 }}>
                {lead}
              </Typography>
            )}
            {paragraphs.map((paragraph) => (
              <Typography key={paragraph} sx={{ fontSize: "1rem", lineHeight: "26px", color: bmColors.slate600 }}>
                {paragraph}
              </Typography>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}

/** Ordered process representation: numbered steps, no time/price claims. */
export function ProcessContentSection({ section }: { section: ProcessSection }) {
  return (
    <Box component="section">
      {section.heading && (
        <Typography
          component="h2"
          sx={{
            fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
            fontWeight: 700,
            fontSize: { xs: "1.5rem", md: "2rem" },
            lineHeight: "40px",
            color: bmColors.slate950,
            mb: 3,
            textAlign: "center",
          }}
        >
          {section.heading}
        </Typography>
      )}
      <Box component="ol" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: 3, listStyle: "none", m: 0, p: 0 }}>
        {section.steps.map((step) => (
          <Box
            component="li"
            key={step.number}
            sx={{ bgcolor: bmColors.white, border: `1px solid ${bmColors.slate200}`, borderRadius: "12px", p: 3 }}
          >
            <Typography sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: "1.75rem", color: bmColors.primary600, mb: 1 }}>
              {step.number}
            </Typography>
            <Typography component="h3" sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: "1.125rem", color: bmColors.slate950, mb: 1 }}>
              {step.title}
            </Typography>
            <Typography sx={{ fontSize: "0.9375rem", lineHeight: "24px", color: bmColors.slate600 }}>{step.description}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
