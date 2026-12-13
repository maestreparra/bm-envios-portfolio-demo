import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Next.js 16 renamed the middleware entry point to `proxy.ts`. This wraps
 * next-intl's routing middleware, which enforces the always-on locale
 * prefix and rejects/redirects unprefixed paths. Static alias redirects
 * (see `next.config.ts` / `src/lib/routes.ts`) run before this proxy for
 * matching paths, so this only needs to handle locale-prefix enforcement
 * and invalid-locale passthrough (real 404 is produced by
 * `src/app/[locale]/layout.tsx` calling `notFound()`).
 */
export default createMiddleware(routing);

export const config = {
  // Match all paths except Next.js internals, API routes, and files with
  // an extension (static assets).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
