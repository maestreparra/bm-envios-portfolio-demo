import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { bmColors } from "@/theme/theme";
import storeLogoPaths from "@/lib/storeLogoPaths";

const storeNames = ["eBay", "Amazon", "Walmart", "Costco", "Target", "Best Buy"] as const;

/**
 * Store/partner logo strip: mobile text-chip scroller + desktop inline SVG logo row +
 * no-affiliation disclaimer, mapped to the protected prototype's
 * `StoreLogoStrip.tsx` under Direction A.
 */
export default async function StoreLogoStrip() {
  const t = await getTranslations("storeLogoStrip");

  return (
    <Box
      component="section"
      aria-labelledby="store-strip-heading"
      sx={{
        bgcolor: bmColors.white,
        borderTop: `1px solid ${bmColors.slate200}`,
        borderBottom: `1px solid ${bmColors.slate200}`,
        py: 3,
        overflow: "hidden",
      }}
    >
      <Box sx={{ maxWidth: 1440, mx: "auto", px: { xs: 2, sm: 3, lg: 5 } }}>
        <Typography
          id="store-strip-heading"
          component="h2"
          sx={{
            fontFamily: { xs: '"Montserrat", sans-serif', md: '"Inter", sans-serif' },
            fontWeight: { xs: 700, md: 600 },
            fontSize: { xs: "1.25rem", md: "0.875rem" },
            color: bmColors.slate950,
            textAlign: { xs: "left", md: "center" },
            mb: 2.5,
            letterSpacing: { xs: 0, md: "0.04em" },
            textTransform: { xs: "none", md: "uppercase" },
          }}
        >
          <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>
            {t("headingShort")}
          </Box>
          <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>
            {t("headingFull")}
          </Box>
        </Typography>

        {/* Mobile: text-chip horizontal scroll */}
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            gap: 1,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            pb: 0.5,
            msOverflowStyle: "none",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {storeNames.map((name) => (
            <Box
              key={name}
              sx={{
                flexShrink: 0,
                scrollSnapAlign: "start",
                display: "flex",
                alignItems: "center",
                px: 1.5,
                py: 1.25,
                height: 44,
                bgcolor: "#f1f5f9",
                borderRadius: 1,
              }}
            >
              <Typography sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 600, fontSize: "0.875rem", color: bmColors.slate950, whiteSpace: "nowrap" }}>
                {name}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Tablet + desktop: SVG logo row */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", justifyContent: "space-between" }}>
          <Box role="img" aria-label="eBay" sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 52 }}>
            <svg aria-hidden fill="none" height="52.8991" viewBox="0 0 132 52.8991" width="132">
              <g>
                <path d={storeLogoPaths.p44fc200} fill="#FFBC13" />
                <path d={storeLogoPaths.pee17600} fill="#F12C2D" />
                <path d={storeLogoPaths.p12da7500} fill="#0968F6" />
                <path d={storeLogoPaths.p9e50e80} fill="#93C822" />
              </g>
            </svg>
          </Box>

          <Box role="img" aria-label="Amazon" sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 50 }}>
            <svg aria-hidden fill="none" height="50.2349" viewBox="0 0 150.002 50.2349" width="150">
              <g>
                <path d={storeLogoPaths.p37de4e00} fill="#171D27" />
                <path d={storeLogoPaths.p26c8c300} fill="#FF6201" />
                <path d={storeLogoPaths.pab447f0} fill="#FF6201" />
              </g>
            </svg>
          </Box>

          <Box role="img" aria-label="Walmart" sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 30 }}>
            <svg aria-hidden fill="none" height="30.4208" viewBox="0 0 160 30.4208" width="160">
              <g>
                <path d={storeLogoPaths.p1a3c2d00} fill="#0053E2" />
                <path d={storeLogoPaths.p12b151c0} fill="#0053E2" />
                <path d={storeLogoPaths.p6c8f600} fill="#0053E2" />
                <path d={storeLogoPaths.p16c8b00} fill="#0053E2" />
                <path d={storeLogoPaths.p26d19bc0} fill="#0053E2" />
                <path d={storeLogoPaths.p3f51db80} fill="#0053E2" />
                <path d={storeLogoPaths.p357e780} fill="#0053E2" />
              </g>
            </svg>
          </Box>

          <Box role="img" aria-label="Costco" sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 53 }}>
            <svg aria-hidden fill="none" height="53.0149" viewBox="0 0 148 53.0149" width="148">
              <g>
                <path d={storeLogoPaths.p127db100} fill="white" />
                <path d={storeLogoPaths.p1a989ff0} fill="#005DAA" />
                <path d={storeLogoPaths.p8b55300} fill="#005DAA" />
                <path d={storeLogoPaths.p3f5a8800} fill="#005DAA" />
                <path d={storeLogoPaths.p3ff0200} fill="#005DAA" />
                <path d={storeLogoPaths.p254dd900} fill="#005DAA" />
                <g>
                  <path d={storeLogoPaths.p398c4f00} fill="#E31837" />
                  <path d={storeLogoPaths.p1a398500} fill="#E31837" />
                  <path d={storeLogoPaths.p360b5100} fill="#E31837" />
                </g>
                <path d={storeLogoPaths.p1c333080} fill="#005DAA" />
              </g>
            </svg>
          </Box>

          <Box role="img" aria-label="Target" sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 56 }}>
            <svg aria-hidden fill="none" height="48.4958" viewBox="0 0 38.0836 48.4958" width="38">
              <g>
                <path d={storeLogoPaths.p29b27e00} fill="#CC0000" />
                <path d={storeLogoPaths.p1a281e00} fill="#CC0000" />
                <path d={storeLogoPaths.p23f7a2a0} fill="#CC0000" />
                <path d={storeLogoPaths.p1209c5c0} fill="#CC0000" />
                <path d={storeLogoPaths.p2266e320} fill="#CC0000" />
                <path d={storeLogoPaths.p3ec05380} fill="#CC0000" />
                <path d={storeLogoPaths.p36da2f00} fill="#CC0000" />
                <path d={storeLogoPaths.p3bfe9ef0} fill="#CC0000" />
              </g>
            </svg>
          </Box>

          <Box role="img" aria-label="Best Buy" sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: 56 }}>
            <svg aria-hidden fill="none" height="56" viewBox="0 0 81.2686 56" width="81.2686">
              <g>
                <g>
                  <path d={storeLogoPaths.p2abc4571} fill="#010101" />
                  <path clipRule="evenodd" d={storeLogoPaths.p5143c80} fill="#F6EB16" fillRule="evenodd" />
                  <path clipRule="evenodd" d={storeLogoPaths.pe986fc0} fill="#010101" fillRule="evenodd" />
                  <path clipRule="evenodd" d={storeLogoPaths.p1fd0c200} fill="#010101" fillRule="evenodd" />
                  <path clipRule="evenodd" d={storeLogoPaths.p1d60db00} fill="#010101" fillRule="evenodd" />
                  <path clipRule="evenodd" d={storeLogoPaths.pa3428f0} fill="#010101" fillRule="evenodd" />
                  <path clipRule="evenodd" d={storeLogoPaths.p35e53870} fill="#010101" fillRule="evenodd" />
                  <g>
                    <path clipRule="evenodd" d={storeLogoPaths.p6d59400} fill="#010101" fillRule="evenodd" />
                  </g>
                  <g>
                    <path d={storeLogoPaths.pd0c7c80} fill="#010101" />
                  </g>
                </g>
                <path d={storeLogoPaths.p17147d30} fill="#010101" />
                <path d={storeLogoPaths.p142e8600} fill="white" />
                <g>
                  <path d={storeLogoPaths.p21c864f0} fill="#010101" />
                </g>
              </g>
            </svg>
          </Box>
        </Box>

        <Typography sx={{ fontFamily: '"Inter", sans-serif', fontSize: "0.6875rem", color: bmColors.slate500, textAlign: { xs: "left", md: "center" }, mt: 2 }}>
          {t("disclaimer")}
        </Typography>
      </Box>
    </Box>
  );
}
