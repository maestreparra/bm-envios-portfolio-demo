import { describe, expect, it } from "vitest";
import { primaryNavItems, resolveNavHref, homeHref, quoteHref, registrationHref } from "@/content/navigation";

describe("Header locale-switch route mapping (content layer)", () => {
  it("resolves every primary nav item to a locale-prefixed path in both locales", () => {
    for (const item of primaryNavItems) {
      const es = resolveNavHref(item.routeKey, "es");
      const en = resolveNavHref(item.routeKey, "en");
      expect(es.startsWith("/es")).toBe(true);
      expect(en.startsWith("/en")).toBe(true);
    }
  });

  it("resolves Home, Quote, and Registration hrefs per locale", () => {
    expect(homeHref("es")).toBe("/es");
    expect(homeHref("en")).toBe("/en");
    expect(quoteHref("es")).toBe("/es/cotizar");
    expect(quoteHref("en")).toBe("/en/get-a-quote");
    expect(registrationHref("es")).toBe("/es/registro");
    expect(registrationHref("en")).toBe("/en/register");
  });

  it("throws for an unknown route key rather than silently resolving", () => {
    expect(() => resolveNavHref("not-a-real-route", "es")).toThrow();
  });
});
