import { describe, expect, it } from "vitest";
import { resolveLocaleSwitchTarget } from "@/lib/localeSwitch";

describe("resolveLocaleSwitchTarget (header locale-switch mapping)", () => {
  it("maps Home in Spanish to Home in English", () => {
    expect(resolveLocaleSwitchTarget("/es", "", "", "en")).toBe("/en");
  });

  it("maps a canonical route with a different slug per locale", () => {
    expect(resolveLocaleSwitchTarget("/es/paises", "", "", "en")).toBe("/en/countries");
    expect(resolveLocaleSwitchTarget("/en/countries", "", "", "es")).toBe("/es/paises");
  });

  it("preserves query parameters and hash fragments across the switch", () => {
    expect(resolveLocaleSwitchTarget("/es/servicios/carga-aerea", "?source=p1", "#details", "en")).toBe(
      "/en/services/air-freight?source=p1#details",
    );
  });

  it("falls back to swapping only the locale prefix for unmapped paths", () => {
    expect(resolveLocaleSwitchTarget("/es/some-unmapped-path", "", "", "en")).toBe("/en/some-unmapped-path");
  });

  it("is a no-op path-wise when switching to the same locale", () => {
    expect(resolveLocaleSwitchTarget("/es", "", "", "es")).toBe("/es");
  });
});
