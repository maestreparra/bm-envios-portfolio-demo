import { Box } from "@mui/material";
import Image from "next/image";

/**
 * Approved BM Envíos wordmark logo. The source raster
 * lives only inside the protected prototype's generated `src/imports` tree;
 * the actual approved logo mark (not the whole generated component/page
 * architecture) was copied once and optimized to WebP at
 * `public/images/bm-envios-logo.webp` (600x78, ~19KB), which this renders
 * via `next/image`.
 *
 * Fixed-width box + `objectFit: contain`, matching the prototype's
 * `Header.tsx` (160x32 in the toolbar, 140x28 in the drawer) rather than
 * the logo's true ~7.7:1 aspect ratio -- rendering at true aspect and only
 * height 32 makes the mark ~246px wide, which overflows the 390px mobile
 * viewport once combined with the language selector and menu button.
 */
export default function Logo({ height = 32, width = 160 }: { height?: number; width?: number }) {
  return (
    <Box sx={{ position: "relative", height, width }}>
      <Image src="/images/bm-envios-logo.webp" alt="BM Envíos" fill priority style={{ objectFit: "contain" }} />
    </Box>
  );
}
