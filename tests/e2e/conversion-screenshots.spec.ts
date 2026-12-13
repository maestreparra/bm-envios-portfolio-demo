import { test, expect } from "@playwright/test";
import path from "node:path";
import esMessages from "../../src/messages/es.json";

/**
 * Conversion/legal-page required visual evidence, saved under the local
 * evidence output directory below (internal, gitignored -- never part of
 * the public repository) for Giomar's review. Only visibly fictional demo
 * data is used.
 */
const evidenceDir = path.resolve(__dirname, "../../evidence/conversion/screenshots");

const conversionRoutes: { key: string; es: string; en: string }[] = [
  { key: "quote", es: "/es/cotizar", en: "/en/get-a-quote" },
  { key: "contact", es: "/es/contacto", en: "/en/contact" },
  { key: "registration", es: "/es/registro", en: "/en/register" },
];
const legalRoutes: { key: string; es: string; en: string }[] = [
  { key: "privacy", es: "/es/politica-de-privacidad", en: "/en/privacy-policy" },
  { key: "terms", es: "/es/terminos-y-condiciones", en: "/en/terms-and-conditions" },
];

const conversionViewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];
const legalViewports = [
  { name: "390", width: 390, height: 844 },
  { name: "1440", width: 1440, height: 900 },
];

for (const route of conversionRoutes) {
  for (const viewport of conversionViewports) {
    test(`capture ${route.key} (es) at ${viewport.name}px`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(route.es);
      await expect(page.getByRole("dialog")).toBeHidden();
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(evidenceDir, `${route.key}-es-${viewport.name}.png`), fullPage: true });
    });
  }
  for (const viewport of [conversionViewports[0], conversionViewports[2]]) {
    test(`capture ${route.key} (en) at ${viewport.name}px`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(route.en);
      await expect(page.getByRole("dialog")).toBeHidden();
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(evidenceDir, `${route.key}-en-${viewport.name}.png`), fullPage: true });
    });
  }
}

for (const route of legalRoutes) {
  for (const viewport of legalViewports) {
    test(`capture ${route.key} (es) at ${viewport.name}px`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(route.es);
      await expect(page.getByRole("dialog")).toBeHidden();
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(evidenceDir, `${route.key}-es-${viewport.name}.png`), fullPage: true });
    });
    test(`capture ${route.key} (en) at ${viewport.name}px`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(route.en);
      await expect(page.getByRole("dialog")).toBeHidden();
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(evidenceDir, `${route.key}-en-${viewport.name}.png`), fullPage: true });
    });
  }
}

test("capture quote (es, 390px) validation-error state", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es/cotizar");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(evidenceDir, "quote-es-390-validation-error.png"), fullPage: true });
});

test("capture quote (en, 1440px) validation-error state", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/get-a-quote");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByRole("button", { name: "Try the demonstration" }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(evidenceDir, "quote-en-1440-validation-error.png"), fullPage: true });
});

test("capture registration (es, 390px) demo-success state", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es/registro");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByLabel(esMessages.forms.fields.fullName.label, { exact: false }).fill("Demo User");
  await page.getByLabel(esMessages.forms.fields.email.label, { exact: false }).fill("demo@example.invalid");
  await page.getByLabel(esMessages.forms.fields.phone.label, { exact: false }).fill("+1 202 555 0100");
  await page.getByRole("combobox", { name: esMessages.forms.fields.countryOfResidence.label }).click();
  await page.getByRole("option", { name: esMessages.forms.options.countries.venezuela }).click();
  await page.getByLabel(esMessages.forms.fields.city.label, { exact: false }).fill("Demo City");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(evidenceDir, "registration-es-390-demo-success.png"), fullPage: true });
});

test("capture registration (en, 1440px) demo-success state", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/register");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByLabel("Full name", { exact: false }).fill("Demo User");
  await page.getByLabel("Email address", { exact: false }).fill("demo@example.invalid");
  await page.getByLabel("Phone or WhatsApp", { exact: false }).fill("+1 202 555 0100");
  await page.getByRole("combobox", { name: "Country of residence" }).click();
  await page.getByRole("option", { name: "Colombia" }).click();
  await page.getByLabel("City", { exact: false }).fill("Demo City");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Try the demonstration" }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(evidenceDir, "registration-en-1440-demo-success.png"), fullPage: true });
});

test("capture contact (es, 390px) recoverable-error state", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
  await page.addInitScript(() => {
    (window as typeof window & { __p5cForceDemoFailureOnce?: boolean }).__p5cForceDemoFailureOnce = true;
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es/contacto");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByLabel(esMessages.forms.fields.fullName.label, { exact: false }).fill("Demo User");
  await page.getByLabel(esMessages.forms.fields.phone.label, { exact: false }).fill("+1 202 555 0100");
  await page.getByLabel(esMessages.forms.fields.message.label, { exact: false }).fill("Local demo message only.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(evidenceDir, "contact-es-390-recoverable-error.png"), fullPage: true });
});

test("capture contact (en, 1440px) recoverable-error state", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
  await page.addInitScript(() => {
    (window as typeof window & { __p5cForceDemoFailureOnce?: boolean }).__p5cForceDemoFailureOnce = true;
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/contact");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByLabel("Full name", { exact: false }).fill("Demo User");
  await page.getByLabel("Phone or WhatsApp", { exact: false }).fill("+1 202 555 0100");
  await page.getByLabel("Message", { exact: false }).fill("Local demo message only.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Try the demonstration" }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(evidenceDir, "contact-en-1440-recoverable-error.png"), fullPage: true });
});

test.describe("Header breakpoint transition inspection at 900 and 1200px", () => {
  test("quote (es) at 900px", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.setViewportSize({ width: 900, height: 900 });
    await page.goto("/es/cotizar");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(evidenceDir, "quote-es-900-breakpoint.png"), fullPage: false });
  });
  test("quote (es) at 1200px", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.setViewportSize({ width: 1200, height: 900 });
    await page.goto("/es/cotizar");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(evidenceDir, "quote-es-1200-breakpoint.png"), fullPage: false });
  });
  test("privacy (es) at 900px", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.setViewportSize({ width: 900, height: 900 });
    await page.goto("/es/politica-de-privacidad");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(evidenceDir, "privacy-es-900-breakpoint.png"), fullPage: false });
  });
  test("privacy (es) at 1200px", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.setViewportSize({ width: 1200, height: 900 });
    await page.goto("/es/politica-de-privacidad");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(evidenceDir, "privacy-es-1200-breakpoint.png"), fullPage: false });
  });
});
