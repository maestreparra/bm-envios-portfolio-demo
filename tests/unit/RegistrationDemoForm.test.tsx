import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import RegistrationDemoForm from "@/features/forms/RegistrationDemoForm";
import esMessages from "@/messages/es.json";

function renderForm() {
  return render(
    <NextIntlClientProvider locale="es" messages={esMessages}>
      <div id="disclosure-id">{esMessages.forms.disclosure}</div>
      <RegistrationDemoForm disclosureId="disclosure-id" />
    </NextIntlClientProvider>,
  );
}

async function fillRequiredFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(esMessages.forms.fields.fullName.label, { exact: false }), "Demo User");
  await user.type(screen.getByLabelText(esMessages.forms.fields.email.label, { exact: false }), "demo@example.invalid");
  await user.type(screen.getByLabelText(esMessages.forms.fields.phone.label, { exact: false }), "+1 202 555 0100");
  await user.type(screen.getByLabelText(esMessages.forms.fields.city.label, { exact: false }), "Demo City");
  await user.click(screen.getByRole("checkbox"));
}

describe("RegistrationDemoForm", () => {
  afterEach(() => {
    const testWindow = window as typeof window & { __p5cForceDemoFailureOnce?: boolean };
    testWindow.__p5cForceDemoFailureOnce = false;
  });

  it("never renders an identity document, passport, password, payment, or file-upload field", () => {
    renderForm();
    for (const term of [/document/i, /passport/i, /cédula/i, /password/i, /contraseña/i, /card number/i, /tarjeta/i, /upload/i, /adjuntar/i]) {
      expect(screen.queryByLabelText(term)).not.toBeInTheDocument();
    }
    expect(document.querySelector('input[type="file"]')).not.toBeInTheDocument();
    expect(document.querySelector('input[type="password"]')).not.toBeInTheDocument();
  });

  it("renders exactly one form, associated with the disclosure via aria-describedby", () => {
    renderForm();
    expect(screen.getByRole("form")).toHaveAttribute("aria-describedby", "disclosure-id");
  });

  it("address and reference point are optional (submits successfully without them)", async () => {
    const user = userEvent.setup();
    renderForm();
    await fillRequiredFields(user);
    // Country of residence is a Select -- pick it via role combobox.
    await user.click(screen.getByLabelText(esMessages.forms.fields.countryOfResidence.label, { exact: false }));
    await user.click(await screen.findByRole("option", { name: esMessages.forms.options.countries.colombia }));
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toBeInTheDocument());
  });

  it("invalid email is reported with a localized message tied to the field", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(screen.getByLabelText(esMessages.forms.fields.email.label, { exact: false }), "not-an-email");
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));
    await waitFor(() => expect(screen.getByText(esMessages.forms.errors.invalidEmail)).toBeInTheDocument());
  });

  it("a successful submission clears entered values, moves focus to the success heading, and offers reset", async () => {
    const user = userEvent.setup();
    renderForm();
    await fillRequiredFields(user);
    await user.click(screen.getByLabelText(esMessages.forms.fields.countryOfResidence.label, { exact: false }));
    await user.click(await screen.findByRole("option", { name: esMessages.forms.options.countries.venezuela }));
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toHaveFocus());
    expect(screen.queryByLabelText(esMessages.forms.fields.fullName.label, { exact: false })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: esMessages.forms.success.resetAction }));
    expect(await screen.findByLabelText(esMessages.forms.fields.fullName.label, { exact: false })).toHaveValue("");
  });

  it("an injected adapter failure renders a recoverable localized error and permits retry", async () => {
    const user = userEvent.setup();
    renderForm();
    await fillRequiredFields(user);
    await user.click(screen.getByLabelText(esMessages.forms.fields.countryOfResidence.label, { exact: false }));
    await user.click(await screen.findByRole("option", { name: esMessages.forms.options.countries.costa_rica }));

    const testWindow = window as typeof window & { __p5cForceDemoFailureOnce?: boolean };
    testWindow.__p5cForceDemoFailureOnce = true;
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.error.submission)).toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: esMessages.forms.error.retryAction }));
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));
    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toBeInTheDocument());
  });

  it("submitting never triggers a network call or storage write", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(() => {
      throw new Error("must not be called");
    });
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");

    const user = userEvent.setup();
    renderForm();
    await fillRequiredFields(user);
    await user.click(screen.getByLabelText(esMessages.forms.fields.countryOfResidence.label, { exact: false }));
    await user.click(await screen.findByRole("option", { name: esMessages.forms.options.countries.venezuela }));
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toBeInTheDocument());
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();

    fetchSpy.mockRestore();
    storageSpy.mockRestore();
  });
});
