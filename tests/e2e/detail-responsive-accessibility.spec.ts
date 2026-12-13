import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes: { key: string; family: "service" | "country"; es: string; en: string }[] = [
  { key: "air_freight", family: "service", es: "/es/servicios/carga-aerea", en: "/en/services/air-freight" },
  { key: "ocean_freight", family: "service", es: "/es/servicios/carga-maritima", en: "/en/services/ocean-freight" },
  { key: "door_to_door", family: "service", es: "/es/servicios/puerta-a-puerta", en: "/en/services/door-to-door" },
  { key: "mailbox", family: "service", es: "/es/servicios/casillero", en: "/en/services/mailbox" },
  {
    key: "consolidation_storage",
    family: "service",
    es: "/es/servicios/consolidacion-y-almacen",
    en: "/en/services/consolidation-and-storage",
  },
  {
    key: "domestic_ground_freight",
    family: "service",
    es: "/es/servicios/carga-terrestre",
    en: "/en/services/domestic-ground-freight",
  },
  { key: "personal_shopper", family: "service", es: "/es/servicios/personal-shopper", en: "/en/services/personal-shopper" },
  { key: "country_venezuela", family: "country", es: "/es/paises/venezuela", en: "/en/countries/venezuela" },
  { key: "country_colombia", family: "country", es: "/es/paises/colombia", en: "/en/countries/colombia" },
  { key: "country_costa_rica", family: "country", es: "/es/paises/costa-rica", en: "/en/countries/costa-rica" },
];

const mainViewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];

// No horizontal overflow at 390/768/1440 for all twenty detail pages.
for (const route of routes) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    for (const viewport of mainViewports) {
      test(`${route.key} (${locale}) at ${viewport.name}px has no horizontal overflow`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
        await page.goto(path);
        const { scrollWidth, clientWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
      });
    }
  }
}

// One service + one country representative pass at 600/899/900/1199/1200 in ES+EN.
const intermediateViewports = [600, 899, 900, 1199, 1200];
const representative = [routes.find((r) => r.key === "air_freight")!, routes.find((r) => r.key === "country_venezuela")!];

for (const route of representative) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    for (const width of intermediateViewports) {
      test(`${route.key} (${locale}) at ${width}px has no horizontal overflow`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
        await page.goto(path);
        const { scrollWidth, clientWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
      });
    }
  }
}

// Zero serious/critical axe violations on all twenty localized detail pages.
for (const route of routes) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    test(`${route.key} (${locale}) has no serious or critical axe violations`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
      const seriousOrCritical = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(seriousOrCritical, JSON.stringify(seriousOrCritical, null, 2)).toEqual([]);
    });
  }
}

test.describe("No browser console or page errors on representative detail pages", () => {
  for (const route of representative) {
    test(`${route.key} (es) has no console or page errors`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));

      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(route.es);
      await page.waitForLoadState("networkidle");

      expect(consoleErrors, JSON.stringify(consoleErrors)).toEqual([]);
      expect(pageErrors, JSON.stringify(pageErrors)).toEqual([]);
    });
  }
});
