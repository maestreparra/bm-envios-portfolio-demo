import { test } from "@playwright/test";
import path from "node:path";

/**
 * Detail-page visual evidence for Giomar's review and Sol's independent QA:
 * Spanish screenshots of all ten detail pages at 390/768/1440; English
 * screenshots at 390 and 1440 for Air Freight and Venezuela (expansion
 * representatives). Saved under the local evidence output directory below
 * (internal, gitignored -- never part of the public repository).
 */
const routes: { key: string; es: string; en: string }[] = [
  { key: "air_freight", es: "/es/servicios/carga-aerea", en: "/en/services/air-freight" },
  { key: "ocean_freight", es: "/es/servicios/carga-maritima", en: "/en/services/ocean-freight" },
  { key: "door_to_door", es: "/es/servicios/puerta-a-puerta", en: "/en/services/door-to-door" },
  { key: "mailbox", es: "/es/servicios/casillero", en: "/en/services/mailbox" },
  { key: "consolidation_storage", es: "/es/servicios/consolidacion-y-almacen", en: "/en/services/consolidation-and-storage" },
  { key: "domestic_ground_freight", es: "/es/servicios/carga-terrestre", en: "/en/services/domestic-ground-freight" },
  { key: "personal_shopper", es: "/es/servicios/personal-shopper", en: "/en/services/personal-shopper" },
  { key: "country_venezuela", es: "/es/paises/venezuela", en: "/en/countries/venezuela" },
  { key: "country_colombia", es: "/es/paises/colombia", en: "/en/countries/colombia" },
  { key: "country_costa_rica", es: "/es/paises/costa-rica", en: "/en/countries/costa-rica" },
];

const viewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];

const evidenceDir = path.resolve(__dirname, "../../evidence/detail/screenshots");

for (const route of routes) {
  for (const viewport of viewports) {
    test(`capture ${route.key} (es) at ${viewport.name}px`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(route.es);
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(evidenceDir, `${route.key}-es-${viewport.name}.png`), fullPage: true });
    });
  }
}

const englishExpansionRoutes = routes.filter((r) => ["air_freight", "country_venezuela"].includes(r.key));
const englishViewports = viewports.filter((v) => v.name === "390" || v.name === "1440");

for (const route of englishExpansionRoutes) {
  for (const viewport of englishViewports) {
    test(`capture ${route.key} (en) at ${viewport.name}px`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(route.en);
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(evidenceDir, `${route.key}-en-${viewport.name}.png`), fullPage: true });
    });
  }
}
