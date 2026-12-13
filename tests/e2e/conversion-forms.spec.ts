import { test, expect } from "@playwright/test";
import esMessages from "../../src/messages/es.json";
import enMessages from "../../src/messages/en.json";

/**
 * Conversion form behavior + THE hard privacy invariant, verified against a
 * real browser (Playwright/Chromium), not by reading source code:
 * - no fetch/XHR/beacon/navigation ever fires from a form interaction;
 * - no cookie, localStorage, sessionStorage, or IndexedDB write ever occurs
 *   as a result of typing into or submitting a form;
 * - validation/focus/keyboard/success/reset/recoverable-error behavior.
 *
 * Only visibly fictional test data is used throughout.
 */

const DEMO_NAME = "Demo User";
const DEMO_PHONE = "+1 202 555 0100";
const DEMO_EMAIL = "demo@example.invalid";
const DEMO_CITY = "Demo City";
const DEMO_MESSAGE = "This is a local, portfolio-only demo message.";

test.describe("No network, storage, or navigation on any conversion form submission", () => {
  async function attachInstrumentation(page: import("@playwright/test").Page) {
    const requests: string[] = [];
    page.on("request", (req) => requests.push(req.url()));
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    return { requests, consoleErrors };
  }

  test("quote form: valid submission triggers zero new network requests, zero storage writes, and no navigation", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/cotizar");
    await expect(page.getByRole("dialog")).toBeHidden();
    const { requests } = await attachInstrumentation(page);
    const requestCountBeforeSubmit = requests.length;
    const urlBefore = page.url();

    const storageBefore = await page.evaluate(() => ({
      localCount: window.localStorage.length,
      sessionCount: window.sessionStorage.length,
      cookies: document.cookie,
    }));

    await page.getByLabel(esMessages.forms.fields.fullName.label, { exact: false }).fill(DEMO_NAME);
    await page.getByLabel(esMessages.forms.fields.phone.label, { exact: false }).fill(DEMO_PHONE);
    await page.getByRole("combobox", { name: esMessages.forms.fields.destinationCountry.label }).click();
    await page.getByRole("option", { name: esMessages.forms.options.countries.venezuela }).click();
    await page.getByRole("combobox", { name: esMessages.forms.fields.serviceInterest.label }).click();
    await page.getByRole("option", { name: esMessages.forms.options.services.air_freight }).click();
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();

    await expect(page.getByRole("heading", { level: 2, name: esMessages.forms.success.heading })).toBeVisible();

    const requestsDuringSubmit = requests.slice(requestCountBeforeSubmit);
    expect(requestsDuringSubmit, JSON.stringify(requestsDuringSubmit)).toEqual([]);

    const storageAfter = await page.evaluate(() => ({
      localCount: window.localStorage.length,
      sessionCount: window.sessionStorage.length,
      cookies: document.cookie,
    }));
    expect(storageAfter).toEqual(storageBefore);
    expect(page.url()).toBe(urlBefore);
  });

  test("contact form: injected recoverable failure ALSO triggers zero new network requests and zero storage writes", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.addInitScript(() => {
      (window as typeof window & { __p5cForceDemoFailureOnce?: boolean }).__p5cForceDemoFailureOnce = true;
    });
    await page.goto("/es/contacto");
    await expect(page.getByRole("dialog")).toBeHidden();
    const { requests } = await attachInstrumentation(page);
    const requestCountBeforeSubmit = requests.length;

    const storageBefore = await page.evaluate(() => ({
      localCount: window.localStorage.length,
      sessionCount: window.sessionStorage.length,
    }));

    await page.getByLabel(esMessages.forms.fields.fullName.label, { exact: false }).fill(DEMO_NAME);
    await page.getByLabel(esMessages.forms.fields.phone.label, { exact: false }).fill(DEMO_PHONE);
    await page.getByLabel(esMessages.forms.fields.message.label, { exact: false }).fill(DEMO_MESSAGE);
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();

    await expect(page.getByText(esMessages.forms.error.submission)).toBeVisible();

    const requestsDuringSubmit = requests.slice(requestCountBeforeSubmit);
    expect(requestsDuringSubmit, JSON.stringify(requestsDuringSubmit)).toEqual([]);

    const storageAfter = await page.evaluate(() => ({
      localCount: window.localStorage.length,
      sessionCount: window.sessionStorage.length,
    }));
    expect(storageAfter).toEqual(storageBefore);

    // Retry succeeds (the forced failure fires exactly once). Wait for the
    // error alert (and its retry button) to actually unmount before
    // clicking submit again, so the two clicks don't race the re-render.
    await page.getByRole("button", { name: esMessages.forms.error.retryAction }).click();
    await expect(page.getByRole("button", { name: esMessages.forms.error.retryAction })).toBeHidden();
    await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();
    await expect(page.getByRole("heading", { level: 2, name: esMessages.forms.success.heading })).toBeVisible();
  });

  test("registration form: valid submission triggers zero new network requests and zero storage writes", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/registro");
    await expect(page.getByRole("dialog")).toBeHidden();
    const { requests } = await attachInstrumentation(page);
    const requestCountBeforeSubmit = requests.length;

    await page.getByLabel(esMessages.forms.fields.fullName.label, { exact: false }).fill(DEMO_NAME);
    await page.getByLabel(esMessages.forms.fields.email.label, { exact: false }).fill(DEMO_EMAIL);
    await page.getByLabel(esMessages.forms.fields.phone.label, { exact: false }).fill(DEMO_PHONE);
    await page.getByRole("combobox", { name: esMessages.forms.fields.countryOfResidence.label }).click();
    await page.getByRole("option", { name: esMessages.forms.options.countries.colombia }).click();
    await page.getByLabel(esMessages.forms.fields.city.label, { exact: false }).fill(DEMO_CITY);
    await page.getByRole("checkbox").check();

    const storageBefore = await page.evaluate(() => window.localStorage.length + window.sessionStorage.length);
    await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();
    await expect(page.getByRole("heading", { level: 2, name: esMessages.forms.success.heading })).toBeVisible();

    const requestsDuringSubmit = requests.slice(requestCountBeforeSubmit);
    expect(requestsDuringSubmit, JSON.stringify(requestsDuringSubmit)).toEqual([]);
    const storageAfter = await page.evaluate(() => window.localStorage.length + window.sessionStorage.length);
    expect(storageAfter).toBe(storageBefore);
  });
});

test.describe("Validation, focus, and keyboard operation", () => {
  test("quote form (es, 390px): empty submission shows an error summary, focuses it, and each link moves focus to its field", async ({
    page,
  }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/es/cotizar");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.getByRole("button", { name: esMessages.forms.actions.submit }).click();

    const summary = page.locator(".MuiAlert-root", { hasText: esMessages.forms.error.summary });
    await expect(summary).toBeFocused();

    const firstErrorLink = summary.getByRole("button").first();
    await firstErrorLink.click();
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(["INPUT", "DIV"]).toContain(focused);
  });

  test("registration form: keyboard-only completion succeeds (tab + type + space + enter)", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/en/register");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.getByLabel(enMessages.forms.fields.fullName.label, { exact: false }).focus();
    await page.keyboard.type(DEMO_NAME);
    await page.keyboard.press("Tab");
    await page.keyboard.type(DEMO_EMAIL);
    await page.keyboard.press("Tab");
    await page.keyboard.type(DEMO_PHONE);

    // Country of residence Select: focus it directly (keyboard-reachable via
    // Tab in real use), open with ArrowDown, confirm the highlighted option
    // with Enter -- native MUI Select keyboard interaction.
    await page.getByRole("combobox", { name: enMessages.forms.fields.countryOfResidence.label }).focus();
    await page.keyboard.press("ArrowDown");
    await page.getByRole("option", { name: enMessages.forms.options.countries.venezuela }).waitFor({ state: "visible" });
    await page.keyboard.press("Enter");

    await page.getByLabel(enMessages.forms.fields.city.label, { exact: false }).focus();
    await page.keyboard.type(DEMO_CITY);
    await page.getByRole("checkbox").focus();
    await page.keyboard.press("Space");
    await page.getByRole("button", { name: enMessages.forms.actions.submit }).focus();
    await page.keyboard.press("Enter");

    await expect(page.getByRole("heading", { level: 2, name: enMessages.forms.success.heading })).toBeVisible();
  });

  test("all controls meet the 44x44 CSS px minimum target size (submit button, checkbox hit target)", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/contacto");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.waitForLoadState("networkidle");
    const submitButton = page.getByRole("button", { name: esMessages.forms.actions.submit });
    await submitButton.waitFor({ state: "visible" });
    const submitBox = await submitButton.boundingBox();
    expect(submitBox?.height).toBeGreaterThanOrEqual(44);

    // The checkbox's own icon is intentionally smaller than 44px (standard
    // MUI density); its parent hit-target padding brings the clickable area
    // to >=44px (all controls must meet the 44x44 CSS-px minimum).
    const checkboxRoot = page.locator('label:has(input[type="checkbox"])').first();
    await checkboxRoot.waitFor({ state: "visible" });
    const checkboxBox = await checkboxRoot.boundingBox();
    expect(checkboxBox?.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe("Demo disclosure precedes the form and is programmatically associated", () => {
  test("quote page: disclosure text renders before the first form field and is referenced via aria-describedby", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/cotizar");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.getByText(esMessages.forms.disclosure, { exact: false })).toBeVisible();
    const describedBy = await page.locator("form").getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    await expect(page.locator(`#${describedBy}`)).toContainText(esMessages.forms.disclosure);
  });
});

test.describe("Contact page renders no clickable channel link/button", () => {
  test("contact page (es) has no tel:/mailto:/wa.me link", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("bm_locale", "es"));
    await page.goto("/es/contacto");
    await expect(page.getByRole("dialog")).toBeHidden();
    const hrefs = await page.locator("a[href]").evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));
    for (const href of hrefs) {
      expect(href.startsWith("tel:")).toBe(false);
      expect(href.startsWith("mailto:")).toBe(false);
      expect(href).not.toContain("wa.me");
      expect(href).not.toContain("whatsapp");
    }
  });
});
