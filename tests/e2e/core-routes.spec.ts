import { test, expect } from "@playwright/test";

/**
 * Core-route contract: all ten canonical URLs resolve (200,
 * correct <html lang>, exactly one H1, non-empty localized <title>); locale
 * switching preserves the logical route + query + fragment for all five
 * route pairs. Detail, conversion, and legal canonical routes are implemented elsewhere (see
 * detail-routes.spec.ts and conversion-routes.spec.ts).
 */
const routes: { key: string; es: string; en: string }[] = [
  { key: "about", es: "/es/nosotros", en: "/en/about-us" },
  { key: "services", es: "/es/servicios", en: "/en/services" },
  { key: "countries", es: "/es/paises", en: "/en/countries" },
  { key: "how_it_works", es: "/es/como-funciona", en: "/en/how-it-works" },
  { key: "faq", es: "/es/preguntas-frecuentes", en: "/en/faq" },
];

for (const route of routes) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    test(`${route.key} (${locale}) ${path} returns 200, correct lang, one H1, non-empty title`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);
    });
  }
}

// Service/country detail routes are implemented -- see detail-routes.spec.ts.
// Conversion/legal routes are also implemented -- see
// conversion-routes.spec.ts for their full 200/metadata/noindex contract.

test.describe("Unknown / invalid-locale paths under the dynamic route still 404", () => {
  test("an unknown path with a valid locale returns 404", async ({ page }) => {
    const response = await page.goto("/es/this-route-does-not-exist");
    expect(response?.status()).toBe(404);
  });

  test("a deep unknown path under a known core-page segment returns 404", async ({ page }) => {
    const response = await page.goto("/es/nosotros/algo-mas");
    expect(response?.status()).toBe(404);
  });
});

test.describe("Locale switching preserves logical route + query + fragment", () => {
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

test.describe("Core page metadata (server-rendered, before hydration)", () => {
  for (const route of routes) {
    for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
      test(`${route.key}: ${locale.toUpperCase()} page has a self-referencing canonical and reciprocal hreflang/x-default using real translated slugs`, async ({
        request,
      }) => {
        const response = await request.get(path);
        const html = await response.text();
        // Self-referencing canonical points at THIS locale's own real slug.
        expect(html).toContain('rel="canonical"');
        expect(html).toContain(`https://bmenvios.com${path}`);
        // Reciprocal alternates reference the OTHER locale's real translated
        // slug -- never a naive "/es" <-> "/en" prefix swap.
        expect(html.toLowerCase()).toContain('hreflang="es"');
        expect(html.toLowerCase()).toContain('hreflang="en"');
        expect(html.toLowerCase()).toContain('hreflang="x-default"');
        expect(html).toContain(`https://bmenvios.com${route.es}`);
        expect(html).toContain(`https://bmenvios.com${route.en}`);
        // x-default always points at the Spanish canonical, regardless of
        // which locale is currently being served.
        const xDefaultMatch = html.match(/hreflang="x-default"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*hreflang="x-default"/i);
        expect(xDefaultMatch, "expected an hreflang=x-default link tag").toBeTruthy();
        const xDefaultHref = xDefaultMatch?.[1] ?? xDefaultMatch?.[2];
        expect(xDefaultHref).toBe(`https://bmenvios.com${route.es}`);
      });
    }
  }
});

test.describe("Home regression (non-Home routes must not change Home behavior)", () => {
  test("/ still redirects permanently to /es", async ({ request }) => {
    const response = await request.get("/", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toContain("/es");
  });

  test("/es and /en still return 200 with exactly one H1", async ({ page }) => {
    for (const [locale, path] of [["es", "/es"], ["en", "/en"]] as const) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
    }
  });
});

test.describe("Core-page nav links are now active (no longer 404)", () => {
  test("clicking Services in the header navigates to the Services hub", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es");
    await page.getByRole("link", { name: "Servicios" }).first().click();
    await expect(page).toHaveURL(/\/es\/servicios$/);
    const response = await page.reload();
    expect(response?.status()).toBe(200);
  });
});

// C4: RouteCardGrid must render a contextually correct action label per
// card, not always "Ver servicio" ("actions.seeService"). Every assertion
// here is exact-text, scoped to the <main> landmark: several of these pages
// also carry an unrelated "Ver servicios" (plural) hero/CTA button, which a
// plain substring match would incorrectly match against "Ver servicio".
test.describe("Contextual card action labels", () => {
  test("Services hub cards use 'Ver servicio', not the other contexts' labels", async ({ page }) => {
    await page.goto("/es/servicios");
    const main = page.locator("main");
    expect(await main.getByText("Ver servicio", { exact: true }).count()).toBeGreaterThan(0);
    expect(await main.getByText("Conocer más", { exact: true }).count()).toBe(0);
    expect(await main.getByText("Ver destino", { exact: true }).count()).toBe(0);
    expect(await main.getByText("Explorar tema", { exact: true }).count()).toBe(0);
  });

  test("Countries hub cards use 'Ver destino', not 'Ver servicio'", async ({ page }) => {
    await page.goto("/es/paises");
    const main = page.locator("main");
    expect(await main.getByText("Ver destino", { exact: true }).count()).toBeGreaterThan(0);
    expect(await main.getByText("Ver servicio", { exact: true }).count()).toBe(0);
  });

  test("About principle cards use 'Conocer más', not 'Ver servicio'", async ({ page }) => {
    await page.goto("/es/nosotros");
    const main = page.locator("main");
    expect(await main.getByText("Conocer más", { exact: true }).count()).toBeGreaterThan(0);
    expect(await main.getByText("Ver servicio", { exact: true }).count()).toBe(0);
  });

  test("How It Works related-topic cards use 'Explorar tema', not 'Ver servicio'", async ({ page }) => {
    await page.goto("/es/como-funciona");
    const main = page.locator("main");
    expect(await main.getByText("Explorar tema", { exact: true }).count()).toBeGreaterThan(0);
    expect(await main.getByText("Ver servicio", { exact: true }).count()).toBe(0);
  });

  test("English equivalents render the translated contextual labels", async ({ page }) => {
    await page.goto("/en/services");
    expect(await page.locator("main").getByText("See service", { exact: true }).count()).toBeGreaterThan(0);

    await page.goto("/en/countries");
    expect(await page.locator("main").getByText("See destination", { exact: true }).count()).toBeGreaterThan(0);

    await page.goto("/en/about-us");
    expect(await page.locator("main").getByText("Learn more", { exact: true }).count()).toBeGreaterThan(0);

    await page.goto("/en/how-it-works");
    expect(await page.locator("main").getByText("Explore topic", { exact: true }).count()).toBeGreaterThan(0);
  });
});
