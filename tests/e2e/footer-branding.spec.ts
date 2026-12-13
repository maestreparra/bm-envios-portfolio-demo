import { expect, test } from "@playwright/test";

for (const locale of ["es", "en"] as const) {
  test(`renders the original-color BM Envios footer logo in ${locale}`, async ({ page }) => {
    await page.addInitScript((activeLocale) => window.localStorage.setItem("bm_locale", activeLocale), locale);
    await page.goto(`/${locale}`);

    const footer = page.locator("footer");
    const homeLink = footer.getByRole("link", { name: "BM Envíos" });
    const logo = homeLink.locator('img[alt="BM Envíos"]');

    await expect(homeLink).toHaveAttribute("href", `/${locale}`);
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute("src", /bm-envios-logo\.webp/);

    const ancestorFilters = await logo.evaluate((image) => {
      const filters: string[] = [];
      let element: Element | null = image;

      while (element && element.tagName !== "FOOTER") {
        filters.push(window.getComputedStyle(element).filter);
        element = element.parentElement;
      }

      return filters;
    });

    expect(ancestorFilters).not.toContain("brightness(0) invert(1)");
    expect(ancestorFilters.every((filter) => filter === "none")).toBe(true);
  });
}
