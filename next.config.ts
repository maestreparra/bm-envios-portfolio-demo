import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { legacyAliasRedirects } from "./src/lib/routes";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root to this project directory. Without this,
  // Turbopack walks up looking for a lockfile and finds one at the user's
  // home directory, which it refuses to use and warns about on every run.
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      // Root must permanently redirect to the default locale (Spanish).
      { source: "/", destination: "/es", permanent: true },
      // Legacy public call-form URL approved for canonical redirection.
      { source: "/formulario-llamada", destination: "/es/cotizar", permanent: true },
      // Legacy public registration URL.
      { source: "/registro", destination: "/es/registro", permanent: true },
      // Approved alias-to-canonical redirects from the route matrix.
      ...legacyAliasRedirects,
    ];
  },
};

export default withNextIntl(nextConfig);
