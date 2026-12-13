"use client";

import { useId, useState, type MouseEvent } from "react";
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import LanguageIcon from "@mui/icons-material/Language";
import ChevronDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import type { AppLocale } from "@/i18n/routing";
import { primaryNavItems, resolveNavHref, homeHref, quoteHref, registrationHref } from "@/content/navigation";
import { resolveLocaleSwitchTarget } from "@/lib/localeSwitch";
import { bmColors } from "@/theme/theme";
import Logo from "@/components/ui/Logo";

interface SiteHeaderProps {
  locale: AppLocale;
}

/**
 * Interactive header: responsive primary navigation, persistent locale
 * selector, and mobile navigation drawer. Client Component per the P2
 * architecture rule -- everything else in the layout stays server-rendered.
 */
export default function SiteHeader({ locale }: SiteHeaderProps) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();

  const [languageAnchorEl, setLanguageAnchorEl] = useState<HTMLElement | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const reactId = useId();
  const drawerNavId = `nav-drawer-${reactId}`;
  const langMenuId = `lang-menu-${reactId}`;
  const langTriggerId = `lang-trigger-${reactId}`;

  const languageMenuOpen = Boolean(languageAnchorEl);

  const handleLanguageMenuOpen = (event: MouseEvent<HTMLElement>) => {
    setLanguageAnchorEl(event.currentTarget);
  };
  const handleLanguageMenuClose = () => setLanguageAnchorEl(null);

  const switchLocale = (next: AppLocale) => {
    handleLanguageMenuClose();
    if (next === locale) return;
    try {
      window.localStorage.setItem("bm_locale", next);
    } catch {
      // Private browsing / storage disabled -- selection still navigates.
    }
    const search = typeof window !== "undefined" ? window.location.search : "";
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const target = resolveLocaleSwitchTarget(pathname, search, hash, next);
    const trigger = document.getElementById(langTriggerId);
    if (trigger) requestAnimationFrame(() => trigger.focus());
    router.push(target);
  };

  const handleNavClick = () => setDrawerOpen(false);

  return (
    <>
      <AppBar
        position="sticky"
        component="header"
        sx={{ borderRadius: { xs: 0, md: "0 0 8px 8px" }, zIndex: (theme) => theme.zIndex.appBar }}
      >
        <Toolbar
          sx={{
            width: "100%",
            maxWidth: 1440,
            marginInline: "auto",
            boxSizing: "border-box",
            px: { xs: 2, sm: 3, md: 5 },
            minHeight: 72,
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box
            component="a"
            href={homeHref(locale)}
            aria-label="BM Envíos"
            sx={{ flexShrink: 0, display: "flex", alignItems: "center", textDecoration: "none" }}
          >
            <Logo />
          </Box>

          <Box
            component="nav"
            aria-label={t("navigation.ariaLabel")}
            sx={{ display: { xs: "none", lg: "flex" }, gap: { md: 1.5, lg: 3 }, alignItems: "center" }}
          >
            {primaryNavItems.map(({ labelKey, routeKey }) => {
              const href = resolveNavHref(routeKey, locale);
              const isActive = pathname === href;
              return (
                <Typography
                  key={routeKey}
                  component="a"
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  variant="subtitle2"
                  sx={{
                    color: isActive ? bmColors.primary800 : bmColors.slate950,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    "&:hover": { color: bmColors.primary800 },
                    "&:focus-visible": {
                      outline: `2px solid ${bmColors.primary800}`,
                      outlineOffset: 2,
                      borderRadius: 1,
                    },
                  }}
                >
                  {t(labelKey)}
                </Typography>
              );
            })}
          </Box>

          <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
            <Box
              component="button"
              type="button"
              id={langTriggerId}
              aria-label={t("languageSelector.label")}
              aria-haspopup="listbox"
              aria-expanded={languageMenuOpen}
              aria-controls={langMenuId}
              onClick={handleLanguageMenuOpen}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                px: 1.5,
                py: 1,
                minHeight: 44,
                minWidth: 44,
                border: `1px solid ${bmColors.slate200}`,
                borderRadius: 2,
                background: bmColors.white,
                cursor: "pointer",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                fontWeight: 700,
                fontSize: "0.875rem",
                color: bmColors.slate800,
                flexShrink: 0,
                "&:hover": { borderColor: bmColors.primary600 },
                "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: 2 },
              }}
            >
              <LanguageIcon sx={{ fontSize: 16, color: bmColors.slate600 }} />
              {locale.toUpperCase()}
              <ChevronDownIcon sx={{ fontSize: 14, color: bmColors.slate500 }} />
            </Box>

            <Menu
              id={langMenuId}
              anchorEl={languageAnchorEl}
              open={languageMenuOpen}
              onClose={handleLanguageMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              slotProps={{
                paper: { elevation: 2, sx: { borderRadius: 2, mt: 1, minWidth: 200 } },
                list: { role: "listbox", "aria-label": t("languageSelector.label"), "aria-labelledby": langTriggerId },
              }}
            >
              {(["es", "en"] as AppLocale[]).map((loc) => (
                <MenuItem
                  key={loc}
                  onClick={() => switchLocale(loc)}
                  selected={loc === locale}
                  role="option"
                  aria-selected={loc === locale}
                  sx={{ gap: 1, minWidth: 200, minHeight: 44 }}
                >
                  {loc === locale && <CheckIcon sx={{ fontSize: 16, color: bmColors.primary800 }} />}
                  <Typography sx={{ ml: loc === locale ? 0 : 3, fontSize: "0.875rem", fontWeight: 600 }}>
                    {t(`languageSelector.${loc}`)}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>

            <Button
              variant="contained"
              component="a"
              href={quoteHref(locale)}
              sx={{ display: { xs: "none", lg: "flex" }, borderRadius: 2, minHeight: 36, px: 2, fontSize: "0.875rem" }}
            >
              {t("actions.requestQuote")}
            </Button>

            <IconButton
              aria-label={t("navigation.openMenu")}
              aria-expanded={drawerOpen}
              aria-controls={drawerNavId}
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { lg: "none" },
                color: bmColors.slate950,
                minWidth: 44,
                minHeight: 44,
                border: `1px solid ${bmColors.slate200}`,
                borderRadius: 2,
                "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: 2 },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          backdrop: { "aria-hidden": true },
          paper: { id: drawerNavId, role: "dialog", "aria-label": t("navigation.drawerLabel"), sx: { width: 280, pt: 1 } },
        }}
        sx={{ display: { lg: "none" } }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
            borderBottom: `1px solid ${bmColors.slate200}`,
          }}
        >
          <Logo height={28} width={140} />
          <IconButton
            aria-label={t("navigation.closeMenu")}
            onClick={() => setDrawerOpen(false)}
            sx={{ minWidth: 44, minHeight: 44, "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: 2 } }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List component="nav" aria-label={t("navigation.mainPages")} sx={{ py: 1 }}>
          {primaryNavItems.map(({ labelKey, routeKey }) => {
            const href = resolveNavHref(routeKey, locale);
            const isActive = pathname === href;
            return (
              <ListItem key={routeKey} disablePadding>
                <ListItemButton
                  component="a"
                  href={href}
                  onClick={handleNavClick}
                  aria-current={isActive ? "page" : undefined}
                  sx={{ px: 3, py: 1.25, minHeight: 44, "&:focus-visible": { outline: `2px solid ${bmColors.primary800}`, outlineOffset: -2 } }}
                >
                  <ListItemText
                    primary={t(labelKey)}
                    slotProps={{
                      primary: { sx: { fontWeight: 600, fontSize: "0.9375rem", color: isActive ? bmColors.primary800 : bmColors.slate950 } },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Divider />

        <Box sx={{ px: 2, py: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Button
            variant="contained"
            component="a"
            href={quoteHref(locale)}
            onClick={handleNavClick}
            fullWidth
            sx={{ minHeight: 48, borderRadius: 999, fontWeight: 600 }}
          >
            {t("actions.quoteMyShipment")}
          </Button>
          <Button
            variant="outlined"
            component="a"
            href={registrationHref(locale)}
            onClick={handleNavClick}
            fullWidth
            sx={{ minHeight: 48, borderRadius: 999, fontWeight: 600, borderColor: bmColors.primary800, color: bmColors.primary800 }}
          >
            {t("actions.createMailbox")}
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
