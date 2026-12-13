"use client";

import type { ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./theme";

/**
 * SSR-safe MUI style injection for the App Router.
 * `AppRouterCacheProvider` deduplicates and streams Emotion styles so the
 * server and client render the same style order (no flash of unstyled
 * content, no hydration style mismatch).
 */
export default function ThemeRegistry({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
