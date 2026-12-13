import { test } from "@playwright/test";
import path from "node:path";

/**
 * Core-page visual evidence for Giomar's review and Sol's independent QA:
 * Spanish screenshots of all five pages at 390/768/1440; English screenshots
 * at 390 and 1440 for About, Services, and FAQ (text-expansion
 * representatives). Saved under the local evidence output directory below
 * (internal, gitignored -- never part of the public repository).
 */
const routes: { key: string; es: string; en: string }[] = [
  { key: "about", es: "/es/nosotros", en: "/en/about-us" },
  { key: "services", es: "/es/servicios", en: "/en/services" },
  { key: "countries", es: "/es/paises", en: "/en/countries" },
  { key: "how_it_works", es: "/es/como-funciona", en: "/en/how-it-works" },
  { key: "faq", es: "/es/preguntas-frecuentes", en: "/en/faq" },
];

const viewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];

const evidenceDir = path.resolve(__dirname, "../../evidence/core/screenshots");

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

const englishExpansionRoutes = routes.filter((r) => ["about", "services", "faq"].includes(r.key));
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
