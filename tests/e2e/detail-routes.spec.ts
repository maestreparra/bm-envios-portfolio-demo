import { test, expect } from "@playwright/test";
import esMessages from "../../src/messages/es.json";
import enMessages from "../../src/messages/en.json";

/**
 * Detail-route contract: all twenty canonical service/country URLs resolve
 * (200, correct <html lang>, exactly one H1, non-empty localized <title>,
 * exactly one layout-owned <main>); conversion/legal canonical routes are
 * also implemented and return 200 (see tests/e2e/conversion-routes.spec.ts
 * for their full contract); locale switching preserves the logical route +
 * query + fragment for all ten route pairs; metadata is correct.
 */
const routes: { key: string; family: "service" | "country"; breadcrumbKey: keyof typeof esMessages.breadcrumbs; es: string; en: string }[] = [
  { key: "air_freight", family: "service", breadcrumbKey: "airFreight", es: "/es/servicios/carga-aerea", en: "/en/services/air-freight" },
  { key: "ocean_freight", family: "service", breadcrumbKey: "oceanFreight", es: "/es/servicios/carga-maritima", en: "/en/services/ocean-freight" },
  { key: "door_to_door", family: "service", breadcrumbKey: "doorToDoor", es: "/es/servicios/puerta-a-puerta", en: "/en/services/door-to-door" },
  { key: "mailbox", family: "service", breadcrumbKey: "mailbox", es: "/es/servicios/casillero", en: "/en/services/mailbox" },
  {
    key: "consolidation_storage",
    family: "service",
    breadcrumbKey: "consolidationStorage",
    es: "/es/servicios/consolidacion-y-almacen",
    en: "/en/services/consolidation-and-storage",
  },
  {
    key: "domestic_ground_freight",
    family: "service",
    breadcrumbKey: "domesticGroundFreight",
    es: "/es/servicios/carga-terrestre",
    en: "/en/services/domestic-ground-freight",
  },
  {
    key: "personal_shopper",
    family: "service",
    breadcrumbKey: "personalShopper",
    es: "/es/servicios/personal-shopper",
    en: "/en/services/personal-shopper",
  },
  { key: "country_venezuela", family: "country", breadcrumbKey: "countryVenezuela", es: "/es/paises/venezuela", en: "/en/countries/venezuela" },
  { key: "country_colombia", family: "country", breadcrumbKey: "countryColombia", es: "/es/paises/colombia", en: "/en/countries/colombia" },
  {
    key: "country_costa_rica",
    family: "country",
    breadcrumbKey: "countryCostaRica",
    es: "/es/paises/costa-rica",
    en: "/en/countries/costa-rica",
  },
];

const hubPath = { service: { es: "/es/servicios", en: "/en/services" }, country: { es: "/es/paises", en: "/en/countries" } } as const;

for (const route of routes) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    test(`${route.key} (${locale}) ${path} returns 200, correct lang, one H1, non-empty title, one layout-owned main`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);

      const mains = page.locator("main");
      await expect(mains).toHaveCount(1);
      await expect(mains.first()).toHaveAttribute("id", "main-content");
      expect(await page.locator("main main").count()).toBe(0);
    });
  }
}

test.describe("Conversion/legal canonical routes are implemented and return 200", () => {
  for (const path of ["/es/cotizar", "/en/get-a-quote", "/es/registro", "/en/register", "/es/politica-de-privacidad", "/en/terms-and-conditions"]) {
    test(`${path} returns 200`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
    });
  }
});

test.describe("Unknown / invalid path under a known detail-page segment returns 404", () => {
  test("a deep unknown path under /es/servicios returns 404", async ({ page }) => {
    const response = await page.goto("/es/servicios/este-servicio-no-existe");
    expect(response?.status()).toBe(404);
  });

  test("a deep unknown path under /es/paises returns 404", async ({ page }) => {
    const response = await page.goto("/es/paises/nicaragua");
    expect(response?.status()).toBe(404);
  });
});

test.describe("Locale switching preserves logical route + query + fragment (all ten detail-page route pairs)", () => {
  for (const route of routes) {
    test(`${route.key}: switching from ES to EN preserves query and hash`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(`${route.es}?source=qa#details`);
      await expect(page.getByRole("dialog")).toBeHidden();

      await page.getByRole("button", { name: /Cambiar idioma/i }).click();
      await page.getByRole("option", { name: /English/i }).click();

      await expect(page).toHaveURL(new RegExp(`${route.en.replace(/\//g, "\\/")}\\?source=qa#details$`));
    });
  }
});

test.describe("Detail page metadata (server-rendered, before hydration)", () => {
  for (const route of routes) {
    for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
      test(`${route.key}: ${locale.toUpperCase()} page has a self-referencing canonical and reciprocal hreflang/x-default using real translated slugs`, async ({
        request,
      }) => {
        const response = await request.get(path);
        const html = await response.text();
        expect(html).toContain('rel="canonical"');
        expect(html).toContain(`https://bmenvios.com${path}`);
        expect(html.toLowerCase()).toContain('hreflang="es"');
        expect(html.toLowerCase()).toContain('hreflang="en"');
        expect(html.toLowerCase()).toContain('hreflang="x-default"');
        expect(html).toContain(`https://bmenvios.com${route.es}`);
        expect(html).toContain(`https://bmenvios.com${route.en}`);
        const xDefaultMatch = html.match(/hreflang="x-default"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*hreflang="x-default"/i);
        expect(xDefaultMatch, "expected an hreflang=x-default link tag").toBeTruthy();
        const xDefaultHref = xDefaultMatch?.[1] ?? xDefaultMatch?.[2];
        expect(xDefaultHref).toBe(`https://bmenvios.com${route.es}`);
      });
    }
  }
});

test.describe("Breadcrumbs and BreadcrumbList JSON-LD on all twenty detail pages", () => {
  for (const route of routes) {
    for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
      test(`${route.key} (${locale}): three-item breadcrumb nav with aria-current, plus a valid BreadcrumbList with three canonical absolute URLs`, async ({
        page,
        request,
      }) => {
        await page.goto(path);
        // The header's own persistent nav also has an aria-label and is
        // first in DOM order, so select the breadcrumb specifically by its
        // exact aria-label attribute rather than nav[aria-label].first().
        const breadcrumbName = locale === "es" ? "Ruta de navegación" : "Breadcrumb";
        const nav = page.locator(`nav[aria-label="${breadcrumbName}"]`);
        await expect(nav).toBeVisible();
        await expect(nav.locator("li")).toHaveCount(3);
        await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);

        const response = await request.get(path);
        const html = await response.text();
        const scriptMatch = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
        // There may be more than one JSON-LD script tag; find the BreadcrumbList one.
        const allScripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => m[1]);
        expect(scriptMatch, "expected at least one JSON-LD script tag").toBeTruthy();
        const breadcrumbJson = allScripts.map((s) => JSON.parse(s)).find((j) => j["@type"] === "BreadcrumbList");
        expect(breadcrumbJson, "expected a BreadcrumbList JSON-LD object").toBeTruthy();
        expect(breadcrumbJson.itemListElement).toHaveLength(3);

        // Exact expected localized names, positions, and canonical absolute
        // URLs -- not just "some ListItem starting with the origin".
        const messages = locale === "es" ? esMessages : enMessages;
        const expected = [
          { position: 1, name: messages.navigation.home, item: `https://bmenvios.com${locale === "es" ? "/es" : "/en"}` },
          {
            position: 2,
            name: messages.navigation[route.family === "service" ? "services" : "countries"],
            item: `https://bmenvios.com${hubPath[route.family][locale]}`,
          },
          { position: 3, name: messages.breadcrumbs[route.breadcrumbKey], item: `https://bmenvios.com${path}` },
        ];

        expect(breadcrumbJson.itemListElement).toEqual(
          expected.map((e) => ({ "@type": "ListItem", position: e.position, name: e.name, item: e.item })),
        );
        // No unapproved Service/Offer/Product/LocalBusiness/rating/availability schema.
        for (const forbidden of ["Service", "Offer", "Product", "LocalBusiness", "AggregateRating", "Review"]) {
          expect(allScripts.map((s) => JSON.parse(s)["@type"])).not.toContain(forbidden);
        }
      });
    }
  }
});

test.describe("Hub <-> detail navigation uses canonical route-key hrefs", () => {
  test("Services hub links to the Air Freight detail page", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/servicios");
    await page.getByRole("link", { name: /Carga aérea/i }).first().click();
    await expect(page).toHaveURL(/\/es\/servicios\/carga-aerea$/);
  });

  test("Countries hub links to the Venezuela detail page", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/paises");
    await page.getByRole("link", { name: /^Venezuela$/i }).first().click();
    await expect(page).toHaveURL(/\/es\/paises\/venezuela$/);
  });

  test("Air Freight detail breadcrumb links back to the Services hub", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/servicios/carga-aerea");
    const nav = page.locator('nav[aria-label="Ruta de navegación"]');
    await nav.getByRole("link", { name: "Servicios" }).click();
    await expect(page).toHaveURL(/\/es\/servicios$/);
  });
});
