import { createTheme } from "@mui/material/styles";

/**
 * BM Envios design tokens, ported from the protected React/MUI prototype's
 * `src/theme.ts` (brand colors, typography scale, shape, and breakpoints
 * sourced from Direction A - Narrative Flow, Figma node 43:2/4:12).
 */
export const bmColors = {
  primary900: "#0a3560",
  primary800: "#0f4c81",
  primary600: "#3b7bb5",
  primary500: "#0284c7",

  slate950: "#0f172a",
  slate800: "#1e293b",
  slate600: "#475569",
  slate500: "#64748b",
  slate200: "#e2e8f0",
  slate50: "#f8fafc",

  white: "#ffffff",
  accentBlue: "#3b82f6",
  // #93c5fd on #0f4c81 achieves 5.4:1 contrast -- passes WCAG AA for small text.
  footerTagline: "#93c5fd",
} as const;

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: {
      main: bmColors.primary800,
      dark: bmColors.primary900,
      light: bmColors.primary600,
      contrastText: bmColors.white,
    },
    text: {
      primary: bmColors.slate950,
      secondary: bmColors.slate800,
      disabled: bmColors.slate600,
    },
    divider: bmColors.slate200,
    background: {
      default: bmColors.white,
      paper: bmColors.white,
    },
  },
  typography: {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    h1: {
      fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
      fontWeight: 700,
      fontSize: "2.625rem",
    },
    h2: {
      fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
      fontWeight: 700,
      fontSize: "1.625rem",
    },
    h3: {
      fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
      fontWeight: 700,
      fontSize: "1.875rem",
    },
    h4: {
      fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
      fontWeight: 700,
      fontSize: "1.375rem",
    },
    h5: {
      fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
      fontWeight: 700,
      fontSize: "1.25rem",
    },
    body1: {
      fontFamily: "var(--font-inter), Inter, sans-serif",
      fontWeight: 400,
      fontSize: "1rem",
    },
    body2: {
      fontFamily: "var(--font-inter), Inter, sans-serif",
      fontWeight: 400,
      fontSize: "0.875rem",
    },
    subtitle1: {
      fontFamily: "var(--font-inter), Inter, sans-serif",
      fontWeight: 600,
      fontSize: "0.875rem",
    },
    subtitle2: {
      fontFamily: "var(--font-inter), Inter, sans-serif",
      fontWeight: 600,
      fontSize: "0.75rem",
    },
    caption: {
      fontFamily: "var(--font-inter), Inter, sans-serif",
      fontWeight: 400,
      fontSize: "0.75rem",
    },
    button: {
      fontFamily: "var(--font-inter), Inter, sans-serif",
      fontWeight: 600,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 8,
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
          textTransform: "none",
          minHeight: 48,
          paddingLeft: 20,
          paddingRight: 20,
        },
        contained: {
          backgroundColor: bmColors.primary800,
          color: bmColors.white,
          "&:hover": {
            backgroundColor: bmColors.primary900,
          },
        },
        outlined: {
          borderColor: bmColors.primary800,
          color: bmColors.primary800,
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: bmColors.white,
          borderBottom: `1px solid ${bmColors.slate200}`,
          color: bmColors.slate950,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: `1px solid ${bmColors.slate200}`,
          boxShadow: "none",
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          "&:before": { display: "none" },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          maxWidth: "1440px !important",
        },
      },
    },
  },
});

export default theme;
