import { describe, expect, it } from "vitest";
import { canonicalRoutes, legacyAliasRedirects } from "@/lib/routes";
import { routing } from "@/i18n/routing";

describe("locale validation", () => {
  it("declares exactly es and en as supported locales, es as default", () => {
    expect(routing.locales).toEqual(["es", "en"]);
    expect(routing.defaultLocale).toBe("es");
  });

  it("uses an always-on locale prefix with detection disabled", () => {
    expect(routing.localePrefix).toBe("always");
    expect(routing.localeDetection).toBe(false);
  });
});

describe("canonical route mapping", () => {
  it("has a unique route_key per entry", () => {
    const keys = canonicalRoutes.map((r) => r.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("every canonical path is locale-prefixed and unique per locale", () => {
    const esPaths = canonicalRoutes.map((r) => r.es);
    const enPaths = canonicalRoutes.map((r) => r.en);
    expect(new Set(esPaths).size).toBe(esPaths.length);
    expect(new Set(enPaths).size).toBe(enPaths.length);
    for (const route of canonicalRoutes) {
      expect(route.es.startsWith("/es")).toBe(true);
      expect(route.en.startsWith("/en")).toBe(true);
    }
  });

  it("maps the home route to /es and /en", () => {
    const home = canonicalRoutes.find((r) => r.key === "home");
    expect(home).toEqual({ key: "home", es: "/es", en: "/en" });
  });
});

describe("legacy alias redirects", () => {
  it("never redirects a source to itself", () => {
    for (const redirect of legacyAliasRedirects) {
      expect(redirect.source).not.toBe(redirect.destination);
    }
  });

  it("has no duplicate redirect sources", () => {
    const sources = legacyAliasRedirects.map((r) => r.source);
    expect(new Set(sources).size).toBe(sources.length);
  });

  it("every redirect is permanent (308)", () => {
    for (const redirect of legacyAliasRedirects) {
      expect(redirect.permanent).toBe(true);
    }
  });

  it("every redirect destination resolves to a known canonical path", () => {
    const canonicalPaths = new Set<string>(canonicalRoutes.flatMap((r) => [r.es, r.en]));
    for (const redirect of legacyAliasRedirects) {
      expect(canonicalPaths.has(redirect.destination)).toBe(true);
    }
  });
});
