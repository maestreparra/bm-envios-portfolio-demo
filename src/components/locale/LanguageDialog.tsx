"use client";

import { useCallback, useEffect, useState } from "react";
import { Box, ButtonBase, Dialog, DialogContent, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import type { AppLocale } from "@/i18n/routing";
import { resolveLocaleSwitchTarget } from "@/lib/localeSwitch";

const LOCALE_STORAGE_KEY = "bm_locale";

function isValidLocale(value: string | null): value is AppLocale {
  return value === "es" || value === "en";
}

interface LanguageDialogProps {
  locale: AppLocale;
}

/**
 * First-visit language dialog. Server-rendered Home content
 * is never delayed or hidden -- this Client Component mounts alongside the
 * page and only opens the dialog after checking `localStorage` on the
 * client, post-hydration.
 */
export default function LanguageDialog({ locale }: LanguageDialogProps) {
  const t = useTranslations("languageDialog");
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      // Storage unavailable (private browsing) -- treat as absent.
    }
    if (!isValidLocale(stored)) {
      // Intentional: `localStorage` only exists on the client, so the
      // first-visit check (and the resulting dialog open) cannot happen
      // during the initial render without causing a server/client
      // hydration mismatch. Deferring to this effect is correct here,
      // even though it triggers `react-hooks/set-state-in-effect`.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(true);
    }
  }, []);

  const storePreference = useCallback((value: AppLocale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, value);
    } catch {
      // Ignore storage failures; navigation still proceeds.
    }
  }, []);

  const focusPageHeading = useCallback(() => {
    requestAnimationFrame(() => {
      const h1 = document.querySelector<HTMLElement>("h1");
      if (h1) {
        if (!h1.hasAttribute("tabindex")) h1.setAttribute("tabindex", "-1");
        h1.focus({ preventScroll: true });
      }
    });
  }, []);

  function selectLocale(next: AppLocale) {
    storePreference(next);
    if (next === locale) {
      setOpen(false);
      focusPageHeading();
      return;
    }
    const search = typeof window !== "undefined" ? window.location.search : "";
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const target = resolveLocaleSwitchTarget(pathname, search, hash, next);
    setOpen(false);
    router.push(target);
  }

  function handleDismiss() {
    // Dismissing always keeps Spanish. If the current route is English,
    // navigate to its Spanish equivalent (preserving query/hash); if the
    // current route is already Spanish, just close -- no navigation needed.
    storePreference("es");
    setOpen(false);
    if (locale !== "es") {
      const search = typeof window !== "undefined" ? window.location.search : "";
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      const target = resolveLocaleSwitchTarget(pathname, search, hash, "es");
      router.push(target);
      return;
    }
    focusPageHeading();
  }

  function handleDialogClose(_event: unknown, reason: "backdropClick" | "escapeKeyDown") {
    if (reason === "escapeKeyDown") handleDismiss();
    // backdropClick intentionally ignored, matching the prototype.
  }

  const headingId = "bm-language-dialog-heading";
  const descId = "bm-language-dialog-desc";

  return (
    <Dialog
      open={open}
      onClose={handleDialogClose}
      aria-labelledby={headingId}
      aria-describedby={descId}
      maxWidth={false}
      slotProps={{
        paper: {
          sx: {
            borderRadius: "16px",
            boxShadow: "0px 12px 16px rgba(0,0,0,0.18)",
            width: { xs: "calc(100% - 32px)", sm: 480 },
            maxWidth: { xs: "calc(100% - 32px)", sm: 480 },
            m: { xs: 2, sm: "auto" },
          },
        },
      }}
      sx={{
        "& .MuiBackdrop-root": { bgcolor: "rgba(0,0,0,0.56)" },
        "@media (prefers-reduced-motion: reduce)": {
          "& .MuiDialog-paper": { transition: "none !important" },
        },
      }}
    >
      <DialogContent sx={{ p: { xs: "24px", sm: "32px" }, display: "flex", flexDirection: "column", gap: "20px" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", height: 44 }}>
          <ButtonBase
            onClick={handleDismiss}
            aria-label={t("closeAriaLabel")}
            sx={{
              width: 44,
              height: 44,
              borderRadius: "8px",
              bgcolor: "#f1f5f9",
              color: "#475569",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              "&:hover": { bgcolor: "#e2e8f0", color: "#0f172a" },
              "&:focus-visible": { outline: "2px solid #0f4c81", outlineOffset: 2 },
            }}
          >
            <Box component="span" aria-hidden sx={{ fontSize: 18, lineHeight: 1 }}>
              ×
            </Box>
          </ButtonBase>
        </Box>

        <Typography id={headingId} component="h2" sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: { xs: "24px", sm: "32px" }, color: "#0f172a" }}>
          {t("headingEs")}
        </Typography>
        <Typography sx={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 700, fontSize: "18px", color: "#0f4c81" }}>
          {t("headingEn")}
        </Typography>

        <Box id={descId} sx={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "16px", color: "#475569" }}>
          <p style={{ margin: 0 }}>{t("descriptionEs")}</p>
          <p style={{ margin: 0 }}>{t("descriptionEn")}</p>
        </Box>

        <Box role="group" aria-label={t("groupAriaLabel")} sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {(
            [
              { value: "es" as AppLocale, label: "Español", code: "ES", aria: t("optionEsAriaLabel") },
              { value: "en" as AppLocale, label: "English", code: "EN", aria: t("optionEnAriaLabel") },
            ] as const
          ).map((option) => (
            <ButtonBase
              key={option.value}
              onClick={() => selectLocale(option.value)}
              aria-label={option.aria}
              sx={{
                width: "100%",
                height: 64,
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                bgcolor: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: "16px",
                "&:hover": { bgcolor: "#f8fafc" },
                "&:focus-visible": { outline: "2px solid #0f4c81", outlineOffset: 2 },
              }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: "14px", color: "#0f172a" }}>{option.label}</Typography>
              <Box sx={{ bgcolor: "#f1f5f9", borderRadius: "6px", px: "8px", py: "6px" }}>
                <Typography sx={{ fontWeight: 600, fontSize: "12px", color: "#0f4c81" }}>{option.code}</Typography>
              </Box>
            </ButtonBase>
          ))}
        </Box>

        {/* #1e293b, not #475569: axe measured the effective composited
            color at ~3.78:1 against this dialog's surface (below the
            4.5:1 AA minimum for 14px text) -- this darker shade clears
            AA with margin regardless of the exact composited surface. */}
        <Box sx={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "14px", color: "#1e293b" }}>
          <p style={{ margin: 0 }}>{t("footerNoteEs")}</p>
          <p style={{ margin: 0 }}>{t("footerNoteEn")}</p>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
