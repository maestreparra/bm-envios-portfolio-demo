import { Box, type BoxProps } from "@mui/material";

/**
 * Single source of truth for the 1440px centered content grid, ported from
 * the protected prototype's `PageContainer` (padding: 40px >= md, 24px sm,
 * 16px xs, all included within maxWidth).
 */
export default function PageContainer({ sx, children, ...props }: BoxProps) {
  return (
    <Box
      {...props}
      sx={{
        width: "100%",
        maxWidth: 1440,
        marginInline: "auto",
        boxSizing: "border-box",
        px: { xs: 2, sm: 3, md: 5 },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
