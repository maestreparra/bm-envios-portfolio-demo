import { test } from "@playwright/test";
import path from "node:path";

/**
 * Evidence screenshots for product-owner visual review and independent QA.
 * Saved under
 * evidence/screenshots/ as <locale>-<viewport>.png.
 */
const viewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];

const evidenceDir = path.resolve(__dirname, "../../evidence/screenshots");

for (const locale of ["es", "en"] as const) {
  for (const viewport of viewports) {
    test(`capture Home (${locale}) at ${viewport.name}px`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.goto(`/${locale}`);
      await page.waitForTimeout(200);
      await page.screenshot({
        path: path.join(evidenceDir, `home-${locale}-${viewport.name}.png`),
        fullPage: true,
      });
    });
  }
}
