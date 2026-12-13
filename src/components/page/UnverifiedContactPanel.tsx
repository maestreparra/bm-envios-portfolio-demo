import { Box, Typography } from "@mui/material";
import { bmColors } from "@/theme/theme";

interface UnverifiedContactPanelProps {
  text: string;
}

/**
 * Contact-page-only disclosure: explains that no
 * official contact channels (WhatsApp/SMS/phone/email/address/schedule) are
 * included in this portfolio demonstration. Renders no clickable channel
 * link/button of any kind. Server Component.
 */
export default function UnverifiedContactPanel({ text }: UnverifiedContactPanelProps) {
  return (
    <Box
      role="note"
      sx={{
        border: `1px solid ${bmColors.slate200}`,
        borderRadius: "8px",
        p: { xs: 2, md: 2.5 },
      }}
    >
      <Typography sx={{ fontSize: "0.9375rem", lineHeight: 1.6, color: bmColors.slate600 }}>{text}</Typography>
    </Box>
  );
}
