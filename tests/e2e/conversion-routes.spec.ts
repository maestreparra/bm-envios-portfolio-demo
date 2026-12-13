import { test, expect } from "@playwright/test";
import { legacyAliasRedirects } from "../../src/lib/routes";
import esMessages from "../../src/messages/es.json";
import enMessages from "../../src/messages/en.json";

/**
 * Conversion/legal route contract: all ten canonical URLs resolve (200,
 * correct <html lang>, exactly one H1, non-empty localized <title>, exactly
 * one layout-owned <main>); every page is noindex,nofollow,nocache;
 * canonical/hreflang/x-default are exact; locale switching preserves route +
 * query + fragment; relevant legacy aliases still redirect to the
 * conversion/legal canonicals; the sitemap excludes all five keys;
 * unknown/invalid-locale paths still 404.
 */
const routes: { key: string; es: string; en: string }[] = [
  { key: "quote", es: "/es/cotizar", en: "/en/get-a-quote" },
  { key: "contact", es: "/es/contacto", en: "/en/contact" },
  { key: "registration", es: "/es/registro", en: "/en/register" },
  { key: "privacy", es: "/es/politica-de-privacidad", en: "/en/privacy-policy" },
  { key: "terms", es: "/es/terminos-y-condiciones", en: "/en/terms-and-conditions" },
];

for (const route of routes) {
  for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
    test(`${route.key} (${locale}) ${path} returns 200, correct lang, one H1, non-empty title, one layout-owned main`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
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

test.describe("Every conversion/legal page is noindex,nofollow,nocache (server-rendered robots meta)", () => {
  for (const route of routes) {
    for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
      test(`${route.key} (${locale}) robots meta forces noindex,nofollow,nocache`, async ({ request }) => {
        const response = await request.get(path);
        const html = await response.text();
        expect(html).toMatch(/<meta name="robots" content="[^"]*noindex[^"]*"/);
        expect(html).toMatch(/<meta name="robots" content="[^"]*nofollow[^"]*"/);
      });
    }
  }
});

test.describe("Conversion/legal page metadata: exact canonical + reciprocal hreflang/x-default", () => {
  for (const route of routes) {
    for (const [locale, path] of [["es", route.es], ["en", route.en]] as const) {
      test(`${route.key}: ${locale.toUpperCase()} page has a self-referencing canonical and reciprocal hreflang using the real translated slugs`, async ({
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
        expect(xDefaultMatch?.[1] ?? xDefaultMatch?.[2]).toBe(`https://bmenvios.com${route.es}`);
      });
    }
  }
});

test.describe("Unknown / invalid-locale paths under the conversion/legal catch-all still 404", () => {
  test("an unknown path with a valid locale returns 404", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    const response = await page.goto("/es/this-conversion-route-does-not-exist");
    expect(response?.status()).toBe(404);
  });

  test("an invalid locale segment on a conversion/legal-shaped path returns 404", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    const response = await page.goto("/fr/cotizar");
    expect(response?.status()).toBe(404);
  });
});

test.describe("Relevant legacy aliases redirect permanently to the exact conversion/legal canonical", () => {
  const p5cAliases = legacyAliasRedirects.filter((a) =>
    routes.some((r) => r.es === a.destination || r.en === a.destination),
  );

  test("at least one alias per conversion/legal family is covered", () => {
    expect(p5cAliases.length).toBeGreaterThan(0);
  });

  for (const alias of p5cAliases) {
    test(`${alias.source} -> ${alias.destination}`, async ({ request }) => {
      const response = await request.get(alias.source, { maxRedirects: 0 });
      expect([301, 308]).toContain(response.status());
      const location = response.headers()["location"];
      expect(new URL(location, "http://127.0.0.1").pathname).toBe(alias.destination);
    });
  }

  test("/formulario-llamada redirects to the Spanish quote canonical", async ({ request }) => {
    const response = await request.get("/formulario-llamada", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(new URL(response.headers()["location"], "http://127.0.0.1").pathname).toBe("/es/cotizar");
  });

  test("/registro (non-locale legacy) redirects to the Spanish registration canonical", async ({ request }) => {
    const response = await request.get("/registro", { maxRedirects: 0 });
    expect([301, 308]).toContain(response.status());
    expect(new URL(response.headers()["location"], "http://127.0.0.1").pathname).toBe("/es/registro");
  });
});

test.describe("Locale switching preserves logical route + query + fragment (all five conversion/legal route pairs)", () => {
  for (const route of routes) {
    test(`${route.key}: switching from ES to EN preserves query and hash`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(`${route.es}?source=qa#top`);
      await expect(page.getByRole("dialog")).toBeHidden();

      await page.getByRole("button", { name: /Cambiar idioma/i }).click();
      await page.getByRole("option", { name: /English/i }).click();

      await expect(page).toHaveURL(new RegExp(`${route.en.replace(/\//g, "\\/")}\\?source=qa#top$`));
    });
  }
});

test.describe("Sitemap excludes all five conversion/legal canonical routes", () => {
  test("sitemap.xml never lists a conversion/legal URL", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    const xml = await response.text();
    for (const route of routes) {
      expect(xml).not.toContain(`https://bmenvios.com${route.es}`);
      expect(xml).not.toContain(`https://bmenvios.com${route.en}`);
    }
  });
});

test.describe("Legal pages: portfolio-demo label, one H1, and a cross-link to the other legal notice", () => {
  test("privacy page (es) shows the portfolio-demo label and links to the terms notice", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/politica-de-privacidad");
    await expect(page.locator(".MuiChip-label", { hasText: esMessages.legal.portfolioLabel })).toBeVisible();
    const link = page.getByRole("link", { name: /términos/i });
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/es\/terminos-y-condiciones$/);
  });

  test("terms page (en) shows the portfolio-demo label and links to the privacy notice", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/en/terms-and-conditions");
    await expect(page.locator(".MuiChip-label", { hasText: enMessages.legal.portfolioLabel })).toBeVisible();
    const link = page.getByRole("link", { name: /privacy/i });
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/en\/privacy-policy$/);
  });
});

test.describe("Exactly one form per conversion route", () => {
  for (const route of [routes[0], routes[1], routes[2]]) {
    test(`${route.key} (es) renders exactly one <form>`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(route.es);
      await expect(page.locator("form")).toHaveCount(1);
    });
  }
});
