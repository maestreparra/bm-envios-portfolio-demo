import type { MetadataRoute } from "next";
import { SITE_ORIGIN, isSiteIndexable } from "@/config/site";

/**
 * robots.txt behavior gated by SITE_INDEXABLE. Default
 * (missing/false) disallows the whole site; opting in allows canonical
 * Home paths only.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isSiteIndexable()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: [
      { userAgent: "*", allow: ["/es", "/en"], disallow: "/" },
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
