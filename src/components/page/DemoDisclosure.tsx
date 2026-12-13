import { Box, Typography } from "@mui/material";
import { bmColors } from "@/theme/theme";

interface DemoDisclosureProps {
  /** Stable id this text is referenced by, via `aria-describedby`, on the form it precedes. */
  id: string;
  text: string;
}

/**
 * Demo disclosure: renders BEFORE the first form field on every
 * conversion page, and is programmatically associated with the form via
 * `aria-describedby={id}` (set by the client form component that renders
 * after it). Plain text at a normal font size/line-height so it stays fully
 * visible at 200% browser zoom without being clipped. Server Component --
 * purely presentational, no interactivity.
 */
export default function DemoDisclosure({ id, text }: DemoDisclosureProps) {
  return (
    <Box
      id={id}
      role="note"
      sx={{
        bgcolor: bmColors.slate50,
        border: `1px solid ${bmColors.slate200}`,
        borderRadius: "8px",
        p: { xs: 2, md: 2.5 },
      }}
    >
      <Typography sx={{ fontSize: "0.9375rem", lineHeight: 1.6, color: bmColors.slate950 }}>{text}</Typography>
    </Box>
  );
}
