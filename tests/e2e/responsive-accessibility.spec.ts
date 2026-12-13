import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

for (const locale of ["es", "en"] as const) {
  for (const viewport of viewports) {
    test(`Home (${locale}) at ${viewport.name} (${viewport.width}px) has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(`/${locale}`);

      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
  }
}

for (const locale of ["es", "en"] as const) {
  test(`Home (${locale}) has no serious or critical axe violations`, async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto(`/${locale}`);

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
    const seriousOrCritical = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");

    expect(seriousOrCritical, JSON.stringify(seriousOrCritical, null, 2)).toEqual([]);
  });
}

test("Home has exactly one H1 per locale", async ({ page }) => {
  for (const locale of ["es", "en"]) {
    await page.goto(`/${locale}`);
    await expect(page.locator("h1")).toHaveCount(1);
  }
});
