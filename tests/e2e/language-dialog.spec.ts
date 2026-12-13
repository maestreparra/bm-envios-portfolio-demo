import { test, expect } from "@playwright/test";

test.describe("First-visit language dialog", () => {
  test("opens on first visit and offers Spanish/English", async ({ page }) => {
    await page.goto("/es");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("button", { name: /English \(EN\)/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Español \(ES\)/i })).toBeVisible();
  });

  test("a saved preference suppresses the dialog on a later visit", async ({ page, context }) => {
    await page.goto("/es");
    await page.getByRole("button", { name: /Español \(ES\)/i }).click();
    await expect(page.getByRole("dialog")).toBeHidden();

    const page2 = await context.newPage();
    await page2.goto("/es");
    await expect(page2.getByRole("dialog")).toBeHidden();
  });

  test("selecting English navigates to /en and the choice survives reload", async ({ page }) => {
    await page.goto("/es");
    await page.getByRole("button", { name: /English \(EN\)/i }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page.reload();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("dismissing via Escape keeps Spanish content visible", async ({ page }) => {
    await page.goto("/es");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });
});

test.describe("Header locale switch preserves query and hash", () => {
  test("switching locale from the persistent header selector preserves query and hash", async ({ page }) => {
    // Only Home is implemented in this vertical slice, so this exercises
    // the header's real DOM/router path on the one route that actually
    // renders; the differently-slugged canonical-pair mapping (e.g.
    // /es/servicios/carga-aerea <-> /en/services/air-freight) is covered
    // at the unit level in tests/unit/SiteHeader.test.tsx and
    // tests/unit/localeSwitch.test.ts with a mocked pathname.
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es?source=p1#details");
    await expect(page.getByRole("dialog")).toBeHidden();

    await page.getByRole("button", { name: /Cambiar idioma/i }).click();
    await page.getByRole("option", { name: /English/i }).click();

    await expect(page).toHaveURL(/\/en\?source=p1#details$/);
  });
});

test.describe("Dismissal from an English route preserves query and hash", () => {
  test("dismissing via Escape from /en?source=qa#details navigates to the Spanish equivalent, keeps query+hash, and stores es", async ({
    page,
  }) => {
    await page.goto("/en?source=qa#details");
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(page).toHaveURL(/\/es\?source=qa#details$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    const stored = await page.evaluate(() => window.localStorage.getItem("bm_locale"));
    expect(stored).toBe("es");
  });

  test("dismissing via the close button from /en?source=qa#details navigates to the Spanish equivalent and keeps query+hash", async ({
    page,
  }) => {
    await page.goto("/en?source=qa#details");
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.getByRole("button", { name: /Close language selector/i }).click();

    await expect(page).toHaveURL(/\/es\?source=qa#details$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    const stored = await page.evaluate(() => window.localStorage.getItem("bm_locale"));
    expect(stored).toBe("es");
  });

  test("dismissing while already on a Spanish route with query+hash does not change the URL", async ({ page }) => {
    await page.goto("/es?source=qa#details");
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(page).toHaveURL(/\/es\?source=qa#details$/);
  });
});

test.describe("Keyboard-only navigation", () => {
  test("Tab reaches the skip link, then primary header controls", async ({ page }) => {
    // Pre-seed a valid locale preference so the language dialog does not
    // auto-open and steal focus -- this isolates the assertion to normal
    // page tab order (the dialog's own focus-trap/return behavior is
    // covered separately above).
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es");
    await expect(page.getByRole("dialog")).toBeHidden();

    await page.keyboard.press("Tab");
    await expect(page.locator("a.skip-link")).toBeFocused();

    await page.keyboard.press("Tab");
    const focusedIsLogoLink = await page.evaluate(
      () => document.activeElement?.getAttribute("aria-label") === "BM Envíos",
    );
    expect(focusedIsLogoLink).toBe(true);
  });
});
