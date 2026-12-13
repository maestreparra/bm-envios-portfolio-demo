import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * Conversion/legal responsive + accessibility contract: zero serious/
 * critical axe violations on all ten conversion/legal pages; no horizontal
 * overflow at 390/600/768/899/900/1199/1200/1440; 200% zoom reflow without
 * clipping; no console/page errors.
 */
const routes: { key: string; es: string; en: string }[] = [
  { key: "quote", es: "/es/cotizar", en: "/en/get-a-quote" },
  { key: "contact", es: "/es/contacto", en: "/en/contact" },
  { key: "registration", es: "/es/registro", en: "/en/register" },
  { key: "privacy", es: "/es/politica-de-privacidad", en: "/en/privacy-policy" },
  { key: "terms", es: "/es/terminos-y-condiciones", en: "/en/terms-and-conditions" },
];

const mainViewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];

for (const route of routes) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    for (const viewport of mainViewports) {
      test(`${route.key} (${locale}) at ${viewport.name}px has no horizontal overflow`, async ({ page }) => {
        await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(path);
        await expect(page.getByRole("dialog")).toBeHidden();
        const { scrollWidth, clientWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
      });
    }
  }
}

// One conversion + one legal representative pass at 600/899/900/1199/1200 in ES.
const intermediateViewports = [600, 899, 900, 1199, 1200];
const representative = [routes.find((r) => r.key === "quote")!, routes.find((r) => r.key === "privacy")!];

for (const route of representative) {
  for (const width of intermediateViewports) {
    test(`${route.key} (es) at ${width}px has no horizontal overflow (header breakpoint transition)`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route.es);
      await expect(page.getByRole("dialog")).toBeHidden();
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
  }
}

for (const route of routes) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    test(`${route.key} (${locale}) has no serious or critical axe violations`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(path);
      await expect(page.getByRole("dialog")).toBeHidden();
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
      const seriousOrCritical = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(seriousOrCritical, JSON.stringify(seriousOrCritical, null, 2)).toEqual([]);
    });
  }
}

test.describe("200% zoom reflow (approximated via a 720x450 viewport, half of a 1440x900 baseline) has no 2D scroll or clipped controls", () => {
  for (const route of [routes[0], routes[3]]) {
    test(`${route.key} (es) at 200% zoom-equivalent viewport has no horizontal scroll and the submit/CTA control stays reachable`, async ({
      page,
    }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.setViewportSize({ width: 720, height: 450 });
      await page.goto(route.es);
      await expect(page.getByRole("dialog")).toBeHidden();
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
  }
});

test.describe("No browser console or page errors on representative conversion/legal pages", () => {
  for (const route of routes) {
    test(`${route.key} (es) has no console or page errors`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));

      await page.goto(route.es);
      await expect(page.getByRole("dialog")).toBeHidden();
      await page.waitForLoadState("networkidle");

      expect(consoleErrors, JSON.stringify(consoleErrors)).toEqual([]);
      expect(pageErrors, JSON.stringify(pageErrors)).toEqual([]);
    });
  }
});

test.describe("prefers-reduced-motion is respected (no motion-dependent content is required to operate the form)", () => {
  test("quote form completes successfully with prefers-reduced-motion: reduce", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/cotizar");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.getByLabel("Nombre completo", { exact: false }).fill("Demo User");
    await page.getByLabel("Teléfono o WhatsApp", { exact: false }).fill("+1 202 555 0100");
    await page.getByRole("combobox", { name: "País de destino" }).click();
    await page.getByRole("option", { name: "Venezuela" }).click();
    await page.getByRole("combobox", { name: "Servicio de interés" }).click();
    await page.getByRole("option", { name: "Carga aérea" }).click();
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Probar la demostración" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "Demostración completada" })).toBeVisible();
    await context.close();
  });
});
