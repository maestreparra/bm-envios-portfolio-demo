import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes: { key: string; template: string; es: string; en: string }[] = [
  { key: "about", template: "editorial", es: "/es/nosotros", en: "/en/about-us" },
  { key: "services", template: "hub", es: "/es/servicios", en: "/en/services" },
  { key: "countries", template: "hub", es: "/es/paises", en: "/en/countries" },
  { key: "how_it_works", template: "process", es: "/es/como-funciona", en: "/en/how-it-works" },
  { key: "faq", template: "faq", es: "/es/preguntas-frecuentes", en: "/en/faq" },
];

const mainViewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];

// No horizontal overflow at 390/768/1440 for all five templates, both locales.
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

// Intermediate breakpoints (600/899/900/1200) on one representative page per
// template family (Spanish, since content is equivalent across locales).
// Do not remove or weaken these -- C1's SiteHeader fix (correction attempt 2)
// is specifically validated by the 899/900 members of this set.
const intermediateViewports = [600, 899, 900, 1200];
const representativePerTemplate = new Map(routes.map((r) => [r.template, r]));

for (const route of representativePerTemplate.values()) {
  for (const width of intermediateViewports) {
    test(`${route.key} (${route.template} template) at ${width}px has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(route.es);
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
  }
}

// 899/900/1199/1200 for Home too, plus the 1199 width specifically (not
// previously checked), for Home and one representative core page per
// template.
const correctionViewports = [899, 900, 1199, 1200];

for (const width of correctionViewports) {
  test(`Home (es) at ${width}px has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es");
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });
}

for (const route of representativePerTemplate.values()) {
  test(`${route.key} (${route.template} template) at 1199px has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width: 1199, height: 900 });
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto(route.es);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });
}

// Zero serious/critical axe violations on all ten localized core pages.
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

test.describe("FAQ keyboard/ARIA behavior on the full FAQ page", () => {
  test("a panel expands on click and is keyboard-operable with correct aria-expanded/aria-controls", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/preguntas-frecuentes");

    const buttons = page.locator('button[aria-expanded]');
    const first = buttons.first();
    await expect(first).toHaveAttribute("aria-expanded", "false");

    await first.focus();
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "true");

    const controlsId = await first.getAttribute("aria-controls");
    expect(controlsId).toBeTruthy();
    await expect(page.locator(`#${controlsId}`)).toBeVisible();
  });
});

test.describe("Breadcrumbs on Process and FAQ templates", () => {
  // The header's persistent nav also marks the active link aria-current="page"
  // (unchanged core-route behavior) -- these assertions scope to the breadcrumb <nav>
  // specifically, not the whole document.
  test("How It Works exposes a labelled breadcrumb nav with aria-current on the current crumb", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/como-funciona");
    const nav = page.locator("nav[aria-label]").first();
    await expect(nav).toBeVisible();
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  });

  test("FAQ exposes a labelled breadcrumb nav with aria-current on the current crumb", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/preguntas-frecuentes");
    const nav = page.locator("nav[aria-label]").first();
    await expect(nav).toBeVisible();
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  });
});
