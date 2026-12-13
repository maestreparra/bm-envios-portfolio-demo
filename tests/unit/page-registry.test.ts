import { describe, expect, it } from "vitest";
import { corePageRegistry, detailPageRegistry, conversionPageRegistry, legalPageRegistry, pageRegistry } from "@/content/pages";
import { isDemoRoute } from "@/lib/demo-routes";
import { canonicalRoutes } from "@/lib/routes";
import {
  CORE_ROUTE_KEYS,
  DETAIL_ROUTE_KEYS,
  SERVICE_DETAIL_ROUTE_KEYS,
  COUNTRY_DETAIL_ROUTE_KEYS,
  resolveCorePageByPath,
  resolveCorePageByKey,
  resolvePageByPath,
  resolvePageByKey,
} from "@/lib/page-registry";

describe("Core page registry", () => {
  it("has exactly five enabled route keys, matching the contract", () => {
    expect(corePageRegistry.map((e) => e.routeKey).sort()).toEqual([...CORE_ROUTE_KEYS].sort());
    expect(corePageRegistry).toHaveLength(5);
  });

  it("every enabled key has one ES and one EN canonical path in canonicalRoutes", () => {
    for (const entry of corePageRegistry) {
      const route = canonicalRoutes.find((r) => r.key === entry.routeKey);
      expect(route).toBeDefined();
      expect(route?.es.startsWith("/es")).toBe(true);
      expect(route?.en.startsWith("/en")).toBe(true);
    }
  });

  it("every enabled key has complete ES and EN content with a non-empty SEO title/description", () => {
    for (const entry of corePageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const page = entry.content[locale];
        expect(page.seo.title.length).toBeGreaterThan(0);
        expect(page.seo.description.length).toBeGreaterThan(0);
        expect(page.hero.title.length).toBeGreaterThan(0);
        expect(page.hero.body.length).toBeGreaterThan(0);
      }
    }
  });

  it("resolves every canonical core-page URL to exactly one page definition", () => {
    for (const entry of corePageRegistry) {
      const route = canonicalRoutes.find((r) => r.key === entry.routeKey)!;
      const es = resolveCorePageByPath(corePageRegistry, route.es);
      const en = resolveCorePageByPath(corePageRegistry, route.en);
      expect(es?.entry.routeKey).toBe(entry.routeKey);
      expect(es?.locale).toBe("es");
      expect(en?.entry.routeKey).toBe(entry.routeKey);
      expect(en?.locale).toBe("en");
    }
  });

  it("does not resolve unknown or not-yet-implemented (detail/conversion/legal) canonical paths", () => {
    expect(resolveCorePageByPath(corePageRegistry, "/es/servicios/carga-aerea")).toBeUndefined();
    expect(resolveCorePageByPath(corePageRegistry, "/en/countries/venezuela")).toBeUndefined();
    expect(resolveCorePageByPath(corePageRegistry, "/es/cotizar")).toBeUndefined();
    expect(resolveCorePageByPath(corePageRegistry, "/es/this-route-does-not-exist")).toBeUndefined();
  });

  it("resolves by stable route key", () => {
    expect(resolveCorePageByKey(corePageRegistry, "faq")?.routeKey).toBe("faq");
    expect(resolveCorePageByKey(corePageRegistry, "unknown")).toBeUndefined();
  });

  it("Services hub links all seven service categories via route keys", () => {
    const services = resolveCorePageByKey(corePageRegistry, "services")!;
    for (const locale of ["es", "en"] as const) {
      const cardKeys = services.content[locale].sections
        .filter((s) => s.kind === "cardGrid")
        .flatMap((s) => s.cards.map((c) => c.routeKey));
      for (const key of [
        "air_freight",
        "ocean_freight",
        "door_to_door",
        "mailbox",
        "consolidation_storage",
        "domestic_ground_freight",
        "personal_shopper",
      ]) {
        expect(cardKeys).toContain(key);
      }
    }
  });

  it("Countries hub links Venezuela, Colombia, and Costa Rica via route keys", () => {
    const countries = resolveCorePageByKey(corePageRegistry, "countries")!;
    for (const locale of ["es", "en"] as const) {
      const cardKeys = countries.content[locale].sections
        .filter((s) => s.kind === "cardGrid")
        .flatMap((s) => s.cards.map((c) => c.routeKey));
      expect(cardKeys).toEqual(expect.arrayContaining(["country_venezuela", "country_colombia", "country_costa_rica"]));
    }
  });

  it("every card and CTA action routeKey resolves to a known canonical route", () => {
    const knownKeys = new Set(canonicalRoutes.map((r) => r.key));
    for (const entry of corePageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const page = entry.content[locale];
        if (page.hero.primaryAction) expect(knownKeys.has(page.hero.primaryAction.routeKey)).toBe(true);
        if (page.hero.secondaryAction) expect(knownKeys.has(page.hero.secondaryAction.routeKey)).toBe(true);
        if (page.cta) {
          expect(knownKeys.has(page.cta.primaryAction.routeKey)).toBe(true);
          if (page.cta.secondaryAction) expect(knownKeys.has(page.cta.secondaryAction.routeKey)).toBe(true);
        }
        for (const section of page.sections) {
          if (section.kind === "cardGrid") {
            for (const card of section.cards) expect(knownKeys.has(card.routeKey)).toBe(true);
          }
        }
      }
    }
  });
});

describe("Detail page registry", () => {
  it("enables the five portfolio detail routes", () => {
    expect(detailPageRegistry.map((e) => e.routeKey).sort()).toEqual(DETAIL_ROUTE_KEYS.filter(isDemoRoute).sort());
    expect(detailPageRegistry).toHaveLength(5);
    expect(SERVICE_DETAIL_ROUTE_KEYS).toHaveLength(7);
    expect(COUNTRY_DETAIL_ROUTE_KEYS).toHaveLength(3);
  });

  it("every detail key has one ES and one EN canonical path in canonicalRoutes matching the detail route table", () => {
    for (const entry of detailPageRegistry) {
      const route = canonicalRoutes.find((r) => r.key === entry.routeKey);
      expect(route).toBeDefined();
      expect(route?.es.startsWith("/es")).toBe(true);
      expect(route?.en.startsWith("/en")).toBe(true);
    }
  });

  it("every detail key has complete ES and EN content: SEO, hero, guidance, info grid, process, CTA", () => {
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const page = entry.content[locale];
        expect(page.seo.title.length).toBeGreaterThan(0);
        expect(page.seo.description.length).toBeGreaterThan(0);
        expect(page.hero.title.length).toBeGreaterThan(0);
        expect(page.hero.body.length).toBeGreaterThan(0);
        expect(page.guidance.heading.length).toBeGreaterThan(0);
        expect(page.guidance.lead.length).toBeGreaterThan(0);
        expect(page.guidance.paragraphs).toHaveLength(2);
        expect(page.guidance.note.title.length).toBeGreaterThan(0);
        expect(page.guidance.note.body.length).toBeGreaterThan(0);
        expect(page.infoGrid.cards).toHaveLength(3);
        for (const card of page.infoGrid.cards) {
          expect(card.title.length).toBeGreaterThan(0);
          expect(card.body.length).toBeGreaterThan(0);
        }
        expect(page.process.steps).toHaveLength(3);
        expect(page.breadcrumb).toHaveLength(3);
      }
    }
  });

  it("resolves every canonical detail-page URL to exactly one detail page definition", () => {
    for (const entry of detailPageRegistry) {
      const route = canonicalRoutes.find((r) => r.key === entry.routeKey)!;
      const es = resolvePageByPath(detailPageRegistry, route.es);
      const en = resolvePageByPath(detailPageRegistry, route.en);
      expect(es?.entry.routeKey).toBe(entry.routeKey);
      expect(es?.locale).toBe("es");
      expect(en?.entry.routeKey).toBe(entry.routeKey);
      expect(en?.locale).toBe("en");
    }
  });

  it("does not resolve unknown or unimplemented (conversion/legal) canonical paths", () => {
    expect(resolvePageByPath(detailPageRegistry, "/es/cotizar")).toBeUndefined();
    expect(resolvePageByPath(detailPageRegistry, "/en/privacy-policy")).toBeUndefined();
    expect(resolvePageByPath(detailPageRegistry, "/es/this-route-does-not-exist")).toBeUndefined();
  });

  it("resolves by stable route key", () => {
    expect(resolvePageByKey(detailPageRegistry, "air_freight")?.routeKey).toBe("air_freight");
    expect(resolvePageByKey(detailPageRegistry, "country_venezuela")?.routeKey).toBe("country_venezuela");
    expect(resolvePageByKey(detailPageRegistry, "unknown")).toBeUndefined();
  });

  it("every hero/CTA action route key resolves to a known canonical route", () => {
    const knownKeys = new Set(canonicalRoutes.map((r) => r.key));
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const page = entry.content[locale];
        if (page.hero.primaryAction) expect(knownKeys.has(page.hero.primaryAction.routeKey)).toBe(true);
        if (page.hero.secondaryAction) expect(knownKeys.has(page.hero.secondaryAction.routeKey)).toBe(true);
        expect(knownKeys.has(page.cta.primaryAction.routeKey)).toBe(true);
        if (page.cta.secondaryAction) expect(knownKeys.has(page.cta.secondaryAction.routeKey)).toBe(true);
      }
    }
  });

  it("every breadcrumb crumb route key resolves to a known canonical route, with the current crumb marked and last", () => {
    const knownKeys = new Set(canonicalRoutes.map((r) => r.key));
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const crumbs = entry.content[locale].breadcrumb;
        expect(crumbs).toHaveLength(3);
        for (const crumb of crumbs) expect(knownKeys.has(crumb.routeKey)).toBe(true);
        expect(crumbs[0].routeKey).toBe("home");
        expect(crumbs[2].current).toBe(true);
        expect(crumbs[2].routeKey).toBe(entry.routeKey);
      }
    }
  });

  it("service-detail pages link to the Services hub; country-detail pages link to the Countries hub", () => {
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const hubRouteKey = entry.content[locale].breadcrumb[1].routeKey;
        if (SERVICE_DETAIL_ROUTE_KEYS.includes(entry.routeKey as (typeof SERVICE_DETAIL_ROUTE_KEYS)[number])) {
          expect(hubRouteKey).toBe("services");
        } else {
          expect(hubRouteKey).toBe("countries");
        }
      }
    }
  });
});

describe("Conversion page registry", () => {
  it("has exactly three enabled route keys, matching the contract", () => {
    expect(conversionPageRegistry.map((e) => e.routeKey).sort()).toEqual(["contact", "quote", "registration"]);
    expect(conversionPageRegistry).toHaveLength(3);
  });

  it("every entry has complete ES and EN content with a non-empty SEO title/description and hero", () => {
    for (const entry of conversionPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const page = entry.content[locale];
        expect(page.seo.title.length).toBeGreaterThan(0);
        expect(page.seo.description.length).toBeGreaterThan(0);
        expect(page.hero.title.length).toBeGreaterThan(0);
        expect(page.hero.body.length).toBeGreaterThan(0);
        expect(page.infoPanel.heading.length).toBeGreaterThan(0);
        expect(page.infoPanel.paragraphs.length).toBeGreaterThan(0);
      }
    }
  });

  it("every hero omits primaryAction/secondaryAction -- no submit CTA inside the hero", () => {
    for (const entry of conversionPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const hero = entry.content[locale].hero as Record<string, unknown>;
        expect(hero.primaryAction).toBeUndefined();
        expect(hero.secondaryAction).toBeUndefined();
      }
    }
  });

  it("every breadcrumb has exactly two crumbs: Home, current", () => {
    for (const entry of conversionPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const crumbs = entry.content[locale].breadcrumb;
        expect(crumbs).toHaveLength(2);
        expect(crumbs[0].routeKey).toBe("home");
        expect(crumbs[1].current).toBe(true);
        expect(crumbs[1].routeKey).toBe(entry.routeKey);
      }
    }
  });

  it("resolves every canonical conversion-page URL to exactly one page definition", () => {
    for (const entry of conversionPageRegistry) {
      const route = canonicalRoutes.find((r) => r.key === entry.routeKey)!;
      const es = resolvePageByPath(conversionPageRegistry, route.es);
      const en = resolvePageByPath(conversionPageRegistry, route.en);
      expect(es?.entry.routeKey).toBe(entry.routeKey);
      expect(es?.locale).toBe("es");
      expect(en?.entry.routeKey).toBe(entry.routeKey);
      expect(en?.locale).toBe("en");
    }
  });
});

describe("Legal page registry", () => {
  it("has exactly two enabled route keys, matching the contract", () => {
    expect(legalPageRegistry.map((e) => e.routeKey).sort()).toEqual(["privacy", "terms"]);
    expect(legalPageRegistry).toHaveLength(2);
  });

  it("every entry has complete ES and EN content with a non-empty SEO title/description, portfolio label, and cross-link", () => {
    for (const entry of legalPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const page = entry.content[locale];
        expect(page.seo.title.length).toBeGreaterThan(0);
        expect(page.seo.description.length).toBeGreaterThan(0);
        expect(page.portfolioLabel.length).toBeGreaterThan(0);
        expect(page.title.length).toBeGreaterThan(0);
        expect(page.intro.length).toBeGreaterThan(0);
        expect(page.sections.length).toBeGreaterThan(0);
        expect(page.crossLinkLabel.length).toBeGreaterThan(0);
      }
    }
  });

  it("each legal page cross-links to the other legal page", () => {
    const privacy = legalPageRegistry.find((e) => e.routeKey === "privacy")!;
    const terms = legalPageRegistry.find((e) => e.routeKey === "terms")!;
    for (const locale of ["es", "en"] as const) {
      expect(privacy.content[locale].crossLinkRouteKey).toBe("terms");
      expect(terms.content[locale].crossLinkRouteKey).toBe("privacy");
    }
  });

  it("every breadcrumb has exactly two crumbs: Home, current", () => {
    for (const entry of legalPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const crumbs = entry.content[locale].breadcrumb;
        expect(crumbs).toHaveLength(2);
        expect(crumbs[0].routeKey).toBe("home");
        expect(crumbs[1].current).toBe(true);
        expect(crumbs[1].routeKey).toBe(entry.routeKey);
      }
    }
  });
});

describe("Combined core + detail + conversion + legal registry", () => {
  it("has exactly fifteen non-Home entries with no duplicate route keys", () => {
    expect(pageRegistry).toHaveLength(15);
    const keys = pageRegistry.map((e) => e.routeKey);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("is the concatenation of the core, detail, conversion, and legal registries", () => {
    expect(pageRegistry).toEqual([...corePageRegistry, ...detailPageRegistry, ...conversionPageRegistry, ...legalPageRegistry]);
  });

  it("resolves every one of the twenty combined canonical URLs to exactly one page definition", () => {
    for (const entry of pageRegistry) {
      const route = canonicalRoutes.find((r) => r.key === entry.routeKey)!;
      const es = resolvePageByPath(pageRegistry, route.es);
      const en = resolvePageByPath(pageRegistry, route.en);
      expect(es?.entry.routeKey).toBe(entry.routeKey);
      expect(en?.entry.routeKey).toBe(entry.routeKey);
    }
  });
});
