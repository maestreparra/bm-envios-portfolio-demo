import { test, expect } from "@playwright/test";
import { legacyAliasRedirects } from "../../src/lib/routes";

test.describe("Routing and redirects", () => {
  test("/ responds with a permanent redirect to /es", async ({ request }) => {
    const response = await request.get("/", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toContain("/es");
  });

  test("/es returns 200 with <html lang='es'>", async ({ page }) => {
    const response = await page.goto("/es");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });

  test("/en returns 200 with <html lang='en'>", async ({ page }) => {
    const response = await page.goto("/en");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("an unknown route returns HTTP 404", async ({ page }) => {
    const response = await page.goto("/es/this-route-does-not-exist");
    expect(response?.status()).toBe(404);
  });

  test("an invalid locale segment returns HTTP 404", async ({ page }) => {
    const response = await page.goto("/fr");
    expect(response?.status()).toBe(404);
  });

  test("a legacy alias redirects permanently to its canonical path", async ({ request }) => {
    const response = await request.get("/es/services", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toContain("/es/servicios");
  });

  test("the legacy call-form URL redirects to the Spanish quote page", async ({ request }) => {
    const response = await request.get("/formulario-llamada", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toContain("/es/cotizar");
  });

  test("the legacy registration URL redirects to the Spanish registration page", async ({ request }) => {
    const response = await request.get("/registro", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(response.headers()["location"]).toContain("/es/registro");
  });

  test("a core canonical route returns 200, not 404", async ({ page }) => {
    const response = await page.goto("/es/nosotros");
    expect(response?.status()).toBe(200);
  });

  // All ten service/country detail routes are implemented (see
  // tests/e2e/detail-routes.spec.ts for the full twenty-URL suite); this
  // single assertion is kept up to date in place as each route family has
  // been implemented over time.
  test("a detail-page canonical route returns 200, not 404", async ({ page }) => {
    const response = await page.goto("/es/servicios/carga-aerea");
    expect(response?.status()).toBe(200);
  });

  // All five conversion/legal canonical routes are implemented (see
  // tests/e2e/conversion-routes.spec.ts for the full ten-URL suite, including
  // their always-noindex metadata contract); this single assertion is kept
  // up to date in place, following the same precedent as the core/detail
  // updates above.
  test("a conversion/legal canonical route returns 200, not 404", async ({ page }) => {
    const response = await page.goto("/es/cotizar");
    expect(response?.status()).toBe(200);
  });
});

test.describe("Server-visible metadata before hydration", () => {
  test("Spanish Home HTML includes canonical and hreflang alternates", async ({ request }) => {
    const response = await request.get("/es");
    const html = await response.text();
    // Next.js renders the DOM property name `hrefLang` (case-insensitive in
    // HTML, matches the `hreflang` attribute) rather than the lowercase
    // HTML spelling -- match case-insensitively.
    expect(html).toContain('rel="canonical"');
    expect(html.toLowerCase()).toContain('hreflang="es"');
    expect(html.toLowerCase()).toContain('hreflang="en"');
    expect(html.toLowerCase()).toContain('hreflang="x-default"');
  });

  test("English Home HTML includes a non-empty <title>", async ({ request }) => {
    const response = await request.get("/en");
    const html = await response.text();
    expect(html).toMatch(/<title>[^<]+<\/title>/);
  });
});

// Every legacyAliasRedirects entry, not just a spot-check sample, must be
// verified through the production server with its exact destination
// pathname.
test.describe("Every legacy alias redirects permanently to its exact canonical destination", () => {
  for (const alias of legacyAliasRedirects) {
    test(`${alias.source} -> ${alias.destination}`, async ({ request }) => {
      const response = await request.get(alias.source, { maxRedirects: 0 });
      expect([301, 308]).toContain(response.status());
      const location = response.headers()["location"];
      expect(location).toBeTruthy();
      expect(new URL(location, "http://127.0.0.1").pathname).toBe(alias.destination);
    });
  }
});

// src/app/[locale]/layout.tsx owns the document's sole
// <main id="main-content">. No template may render a second,
// nested <main> inside it.
test.describe("Exactly one layout-owned <main> landmark, no nested main", () => {
  const pages = [
    "/es",
    "/en",
    "/es/nosotros",
    "/en/about-us",
    "/es/servicios",
    "/en/services",
    "/es/paises",
    "/en/countries",
    "/es/como-funciona",
    "/en/how-it-works",
    "/es/preguntas-frecuentes",
    "/en/faq",
  ];

  for (const path of pages) {
    test(`${path} has exactly one <main id="main-content"> and no main-in-main nesting`, async ({ page }) => {
      await page.goto(path);
      const mains = page.locator("main");
      await expect(mains).toHaveCount(1);
      await expect(mains.first()).toHaveAttribute("id", "main-content");
      const nestedMainCount = await page.locator("main main").count();
      expect(nestedMainCount).toBe(0);
    });
  }
});
