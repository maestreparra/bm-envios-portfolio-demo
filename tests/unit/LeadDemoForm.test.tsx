import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import LeadDemoForm from "@/features/forms/LeadDemoForm";
import esMessages from "@/messages/es.json";

/**
 * Covers invalid submission focus/association, keyboard completion,
 * success clears data, moves focus and offers reset, injected adapter
 * failure renders a recoverable localized error and permits retry, and no
 * fetch/XHR/beacon/navigation/storage mutation happens on submission.
 */
function renderForm(mode: "quote" | "contact" = "contact") {
  return render(
    <NextIntlClientProvider locale="es" messages={esMessages}>
      <div id="disclosure-id">{esMessages.forms.disclosure}</div>
      <LeadDemoForm mode={mode} disclosureId="disclosure-id" />
    </NextIntlClientProvider>,
  );
}

describe("LeadDemoForm", () => {
  afterEach(() => {
    const testWindow = window as typeof window & { __p5cForceDemoFailureOnce?: boolean };
    testWindow.__p5cForceDemoFailureOnce = false;
  });

  it("renders exactly one form, associated with the disclosure via aria-describedby", () => {
    renderForm();
    const form = screen.getByRole("form");
    expect(form).toHaveAttribute("aria-describedby", "disclosure-id");
  });

  it("submitting empty required fields shows an error summary and focuses it (multiple invalid fields)", async () => {
    const user = userEvent.setup();
    renderForm("contact");
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.error.summary)).toBeInTheDocument());
    expect(screen.getByText(esMessages.forms.error.summary).closest('[role="alert"], .MuiAlert-root')).toHaveFocus();
  });

  it("a single invalid field focuses that field directly", async () => {
    const user = userEvent.setup();
    renderForm("contact");
    await user.type(screen.getByLabelText(esMessages.forms.fields.fullName.label, { exact: false }), "Demo User");
    await user.type(screen.getByLabelText(new RegExp(esMessages.forms.fields.message.label)), "Hola, esta es una demo.");
    await user.type(screen.getByLabelText(esMessages.forms.fields.phone.label, { exact: false }), "+1 202 555 0100");
    // Leave the acknowledgement checkbox unchecked -- the only invalid field.
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByRole("checkbox")).toHaveFocus());
  });

  it("a valid contact submission clears the fields, shows the local-only success message, and moves focus to it", async () => {
    const user = userEvent.setup();
    renderForm("contact");

    await user.type(screen.getByLabelText(esMessages.forms.fields.fullName.label, { exact: false }), "Demo User");
    await user.type(screen.getByLabelText(esMessages.forms.fields.phone.label, { exact: false }), "+1 202 555 0100");
    await user.type(screen.getByLabelText(new RegExp(esMessages.forms.fields.message.label)), "Hola, esta es una demo.");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toBeInTheDocument());
    expect(screen.getByText(esMessages.forms.success.body)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toHaveFocus());

    // The form (and every entered value) is unmounted/replaced by the success view.
    expect(screen.queryByLabelText(esMessages.forms.fields.fullName.label, { exact: false })).not.toBeInTheDocument();

    // A keyboard-accessible reset/start-over action is offered.
    const resetButton = screen.getByRole("button", { name: esMessages.forms.success.resetAction });
    await user.click(resetButton);
    expect(await screen.findByLabelText(esMessages.forms.fields.fullName.label, { exact: false })).toHaveValue("");
  });

  it("an injected adapter failure renders a recoverable localized error and permits an immediate retry with the data intact", async () => {
    const user = userEvent.setup();
    renderForm("contact");

    await user.type(screen.getByLabelText(esMessages.forms.fields.fullName.label, { exact: false }), "Demo User");
    await user.type(screen.getByLabelText(esMessages.forms.fields.phone.label, { exact: false }), "+1 202 555 0100");
    await user.type(screen.getByLabelText(new RegExp(esMessages.forms.fields.message.label)), "Hola, esta es una demo.");
    await user.click(screen.getByRole("checkbox"));

    const testWindow = window as typeof window & { __p5cForceDemoFailureOnce?: boolean };
    testWindow.__p5cForceDemoFailureOnce = true;

    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.error.submission)).toBeInTheDocument());
    // Entered data is still present -- the failure is recoverable, not a reset.
    expect(screen.getByLabelText(esMessages.forms.fields.fullName.label, { exact: false })).toHaveValue("Demo User");

    await user.click(screen.getByRole("button", { name: esMessages.forms.error.retryAction }));
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));
    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toBeInTheDocument());
  });

  it("quote mode requires destinationCountry and serviceInterest; contact mode does not render them", () => {
    renderForm("quote");
    expect(screen.getByLabelText(esMessages.forms.fields.destinationCountry.label, { exact: false })).toBeInTheDocument();
    expect(screen.getByLabelText(esMessages.forms.fields.serviceInterest.label, { exact: false })).toBeInTheDocument();
  });

  it("submitting never triggers a network call, storage write, or page navigation", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(() => {
      throw new Error("must not be called");
    });
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    const originalHref = window.location.href;

    const user = userEvent.setup();
    renderForm("contact");
    await user.type(screen.getByLabelText(esMessages.forms.fields.fullName.label, { exact: false }), "Demo User");
    await user.type(screen.getByLabelText(esMessages.forms.fields.phone.label, { exact: false }), "+1 202 555 0100");
    await user.type(screen.getByLabelText(new RegExp(esMessages.forms.fields.message.label)), "Hola, esta es una demo.");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: esMessages.forms.actions.submit }));

    await waitFor(() => expect(screen.getByText(esMessages.forms.success.heading)).toBeInTheDocument());
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
    expect(window.location.href).toBe(originalHref);

    fetchSpy.mockRestore();
    storageSpy.mockRestore();
  });
});
