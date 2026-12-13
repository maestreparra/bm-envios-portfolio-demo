import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import FaqAccordion from "@/components/home/FaqAccordion";
import esMessages from "@/messages/es.json";

const items = [
  { id: "core-1", question: "Core question one?", answer: "Core answer one." },
  { id: "core-2", question: "Core question two?", answer: "Core answer two." },
];

function renderWithItems() {
  return render(
    <NextIntlClientProvider locale="es" messages={esMessages}>
      <FaqAccordion items={items} />
    </NextIntlClientProvider>,
  );
}

/**
 * Covers the full FAQ page usage of the generalized `FaqAccordion` (the
 * `items` prop path), distinct from tests/unit/FaqAccordion.test.tsx which
 * covers the unchanged Home default (message-catalog-driven) path.
 */
describe("FaqAccordion with explicit items (full FAQ page)", () => {
  it("renders the provided question text instead of the Home message-catalog items", () => {
    renderWithItems();
    expect(screen.getByText("Core question one?")).toBeInTheDocument();
    expect(screen.getByText("Core question two?")).toBeInTheDocument();
  });

  it("all panels start collapsed with aria-expanded false", () => {
    renderWithItems();
    for (const button of screen.getAllByRole("button")) {
      expect(button).toHaveAttribute("aria-expanded", "false");
    }
  });

  it("expands a panel on click and exposes the answer via an ARIA region", async () => {
    const user = userEvent.setup();
    renderWithItems();
    await user.click(screen.getByText("Core question one?"));
    const button = screen.getByText("Core question one?").closest("button");
    expect(button).toHaveAttribute("aria-expanded", "true");
    const regions = screen.getAllByRole("region");
    expect(regions.some((region) => /Core answer one\./.test(region.textContent ?? ""))).toBe(true);
  });

  it("is keyboard operable (Enter toggles the focused summary)", async () => {
    const user = userEvent.setup();
    renderWithItems();
    const firstButton = screen.getAllByRole("button")[0]!;
    firstButton.focus();
    await user.keyboard("{Enter}");
    expect(firstButton).toHaveAttribute("aria-expanded", "true");
  });
});
