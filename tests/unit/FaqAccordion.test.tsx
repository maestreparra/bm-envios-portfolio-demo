import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import FaqAccordion from "@/components/home/FaqAccordion";
import esMessages from "@/messages/es.json";
import enMessages from "@/messages/en.json";

function renderWithLocale(locale: "es" | "en") {
  const messages = locale === "es" ? esMessages : enMessages;
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      <FaqAccordion />
    </NextIntlClientProvider>,
  );
}

describe("FaqAccordion", () => {
  it("renders the correct Spanish question text", () => {
    renderWithLocale("es");
    expect(screen.getByText("¿Cómo creo un casillero?")).toBeInTheDocument();
  });

  it("renders the correct English question text", () => {
    renderWithLocale("en");
    expect(screen.getByText("How do I create a mailbox?")).toBeInTheDocument();
  });

  it("all panels start collapsed with aria-expanded false", () => {
    renderWithLocale("en");
    const buttons = screen.getAllByRole("button");
    for (const button of buttons) {
      expect(button).toHaveAttribute("aria-expanded", "false");
    }
  });

  it("expands a panel on click and exposes the answer via an ARIA region", async () => {
    const user = userEvent.setup();
    renderWithLocale("en");
    const firstQuestion = screen.getByText("How do I create a mailbox?");
    await user.click(firstQuestion);

    const button = firstQuestion.closest('[role="button"], button') ?? firstQuestion.closest("button");
    expect(button).toHaveAttribute("aria-expanded", "true");
    const regions = screen.getAllByRole("region");
    expect(regions.some((region) => /Register online/.test(region.textContent ?? ""))).toBe(true);
  });

  it("is keyboard operable (Enter toggles the focused summary)", async () => {
    const user = userEvent.setup();
    renderWithLocale("en");
    const buttons = screen.getAllByRole("button");
    const firstButton = buttons[0]!;
    firstButton.focus();
    expect(firstButton).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(firstButton).toHaveAttribute("aria-expanded", "true");
  });
});
