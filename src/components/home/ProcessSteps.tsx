import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { processSteps } from "@/content/home";
import { bmColors } from "@/theme/theme";

export default async function ProcessSteps() {
  const t = await getTranslations();

  return (
    <Box component="section" sx={{ bgcolor: bmColors.slate50, borderRadius: "12px", overflow: "hidden" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: { xs: 3, sm: 4, md: 6 },
          alignItems: "center",
          p: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box
          data-testid="home-process-image-frame"
          sx={{
            position: "relative",
            width: { xs: "100%", sm: "46%", md: "50%" },
            height: { xs: 180, sm: 372, md: 356 },
            minWidth: 0,
            flexShrink: 0,
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <Image
            data-testid="home-process-image"
            src="/images/home-process.webp"
            alt=""
            fill
            sizes="(max-width: 599px) calc(100vw - 64px), (max-width: 899px) 46vw, 50vw"
            style={{ objectFit: "cover" }}
          />
        </Box>

        <Box
          component="ol"
          data-testid="home-process-timeline"
          sx={{
            flex: 1,
            minWidth: 0,
            width: { xs: "100%", sm: "auto" },
            listStyle: "none",
            m: 0,
            p: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
        {processSteps.map((step, idx) => (
          <Box key={step.id} component="li" sx={{ display: "flex", gap: 2, position: "relative", minHeight: 112 }}>
            <Box sx={{ width: 40, flexShrink: 0, position: "relative" }}>
              {idx < processSteps.length - 1 && (
                <Box
                  aria-hidden
                  sx={{
                    position: "absolute",
                    left: "50%",
                    top: 40,
                    width: 2,
                    height: "calc(100% - 40px)",
                    bgcolor: bmColors.primary600,
                    transform: "translateX(-50%)",
                  }}
                />
              )}
              <Box
                aria-hidden
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  bgcolor: bmColors.primary800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: bmColors.white, lineHeight: "20px" }}>
                  {step.number}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ flex: 1, pt: 0.5, pb: 2 }}>
              <Typography sx={{ fontWeight: 600, fontSize: "1.125rem", lineHeight: "24px", color: bmColors.slate950, mb: 1 }}>
                {t(`process.${step.id}.title`)}
              </Typography>
              <Typography sx={{ fontSize: "0.875rem", lineHeight: "20px", color: bmColors.slate600 }}>
                {t(`process.${step.id}.description`)}
              </Typography>
            </Box>
          </Box>
        ))}
        </Box>
      </Box>
    </Box>
  );
}
