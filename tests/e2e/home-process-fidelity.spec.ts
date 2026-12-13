import { expect, test } from "@playwright/test";

const locales = ["es", "en"] as const;

for (const locale of locales) {
  test(`Home process (${locale}) renders its approved image and timeline`, async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto(`/${locale}`);

    const image = page.getByTestId("home-process-image");
    const frame = page.getByTestId("home-process-image-frame");
    const timeline = page.getByTestId("home-process-timeline");

    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute("src", /home-process\.webp/);
    await expect(frame).toBeVisible();
    await expect(timeline).toBeVisible();
    await expect(timeline.locator("li")).toHaveCount(3);
  });
}

for (const viewport of [
  { width: 390, height: 844, layout: "stacked" },
  { width: 768, height: 1024, layout: "columns" },
  { width: 1440, height: 1000, layout: "columns" },
] as const) {
  test(`Home process uses ${viewport.layout} composition at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es");

    const frameBox = await page.getByTestId("home-process-image-frame").boundingBox();
    const timelineBox = await page.getByTestId("home-process-timeline").boundingBox();
    expect(frameBox).not.toBeNull();
    expect(timelineBox).not.toBeNull();

    if (viewport.layout === "stacked") {
      expect(frameBox!.y + frameBox!.height).toBeLessThanOrEqual(timelineBox!.y);
    } else {
      expect(frameBox!.x + frameBox!.width).toBeLessThanOrEqual(timelineBox!.x);
      expect(Math.abs(frameBox!.y - timelineBox!.y)).toBeLessThanOrEqual(16);
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
}
