import Image from "next/image";
import { Box, Button, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/routing";
import { resolveNavHref } from "@/content/navigation";
import PageContainer from "@/components/ui/PageContainer";
import { bmColors } from "@/theme/theme";
import type { PageHeroContent } from "@/lib/page-registry";

interface PageHeroProps {
  locale: AppLocale;
  content: PageHeroContent;
}

/**
 * Shared page hero: approved image + gradient overlay, eyebrow, one H1,
 * summary body, and 0-2 route-key actions. Server Component -- no
 * interactivity is required. Reuses `PageContainer` for the 1440px grid.
 */
export default function PageHero({ locale, content }: PageHeroProps) {
  const t = useTranslations();
  const { eyebrow, title, body, image, primaryAction, secondaryAction } = content;

  return (
    <PageContainer sx={{ pt: { xs: 3, md: 4 }, pb: 0 }}>
      <Box sx={{ position: "relative", height: { xs: 480, md: 400 }, borderRadius: "12px", overflow: "hidden" }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 1440px"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(15,76,129,0.88) 0%, rgba(15,76,129,0.38) 68%, rgba(15,76,129,0.04) 100%)",
          }}
        />
        <Box
          sx={{
            position: "relative",
            height: "100%",
            display: "flex",
            alignItems: { xs: "flex-start", sm: "flex-end" },
            px: { xs: 3, sm: 5, md: 7 },
            py: { xs: 4, md: 6 },
          }}
        >
          <Box sx={{ maxWidth: { xs: "100%", md: 700 } }}>
            {eyebrow && (
              <Typography
                component="p"
                sx={{ fontWeight: 600, fontSize: "0.875rem", lineHeight: "20px", color: bmColors.white, mb: 2 }}
              >
                {eyebrow}
              </Typography>
            )}
            <Typography
              component="h1"
              sx={{
                fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: { xs: "1.75rem", md: "2.5rem" },
                lineHeight: { xs: 1.25, md: "48px" },
                color: bmColors.white,
                mb: 2,
              }}
            >
              {title}
            </Typography>
            <Typography sx={{ fontSize: { xs: "1rem", md: "1.125rem" }, lineHeight: "28px", color: bmColors.white, mb: 4 }}>
              {body}
            </Typography>
            {(primaryAction || secondaryAction) && (
              <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
                {primaryAction && (
                  <Button
                    component="a"
                    href={resolveNavHref(primaryAction.routeKey, locale)}
                    variant="contained"
                    sx={{ width: { xs: "100%", sm: "auto" } }}
                  >
                    {t(primaryAction.labelKey)}
                  </Button>
                )}
                {secondaryAction && (
                  <Button
                    component="a"
                    href={resolveNavHref(secondaryAction.routeKey, locale)}
                    sx={{
                      bgcolor: bmColors.slate50,
                      color: bmColors.primary800,
                      border: `1px solid ${bmColors.primary800}`,
                      width: { xs: "100%", sm: "auto" },
                      "&:hover": { bgcolor: bmColors.slate200 },
                    }}
                  >
                    {t(secondaryAction.labelKey)}
                  </Button>
                )}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PageContainer>
  );
}
