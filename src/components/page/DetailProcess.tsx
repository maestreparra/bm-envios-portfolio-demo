import { Box, Typography } from "@mui/material";
import { bmColors } from "@/theme/theme";
import type { DetailProcessContent } from "@/lib/page-registry";

interface DetailProcessProps {
  content: DetailProcessContent;
}

/**
 * Shared detail-page primitive: a semantic ordered three-step process.
 * Each step's number and heading are real content
 * (an `<ol>` with a visible ordinal), not implied only by a decorative
 * connector line, so the sequence remains understandable without it.
 */
export default function DetailProcess({ content }: DetailProcessProps) {
  const { heading, steps } = content;

  return (
    <Box component="section">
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
        {heading}
      </Typography>
      <Box
        component="ol"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" },
          gap: 3,
          listStyle: "none",
          m: 0,
          p: 0,
        }}
      >
        {steps.map((step) => (
          <Box component="li" key={step.number} sx={{ bgcolor: bmColors.slate50, borderRadius: "12px", p: 3 }}>
            <Typography
              sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: "1.75rem", color: bmColors.primary800, mb: 1 }}
            >
              {step.number}
            </Typography>
            <Typography
              component="h3"
              sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: "1.125rem", color: bmColors.slate950, mb: 1 }}
            >
              {step.title}
            </Typography>
            <Typography sx={{ fontSize: "0.9375rem", lineHeight: "24px", color: bmColors.slate600 }}>{step.description}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
