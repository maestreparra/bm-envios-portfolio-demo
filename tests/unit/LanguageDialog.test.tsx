import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import LanguageDialog from "@/components/locale/LanguageDialog";
import esMessages from "@/messages/es.json";
import enMessages from "@/messages/en.json";
import type { AppLocale } from "@/i18n/routing";

const pushMock = vi.fn();
const pathnameMock = vi.fn<() => string>(() => "/es");

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  usePathname: () => pathnameMock(),
  useSearchParams: () => new URLSearchParams(),
}));

function renderDialog(locale: AppLocale = "es") {
  const messages = locale === "es" ? esMessages : enMessages;
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      <LanguageDialog locale={locale} />
    </NextIntlClientProvider>,
  );
}

describe("LanguageDialog open/closed preference logic", () => {
  beforeEach(() => {
    window.localStorage.clear();
    pushMock.mockClear();
    pathnameMock.mockReturnValue("/es");
    window.history.pushState({}, "", "/es");
  });
  afterEach(() => {
    window.localStorage.clear();
  });

  it("opens when no bm_locale preference is stored", async () => {
    renderDialog();
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
  });

  it("opens when the stored preference is invalid", async () => {
    window.localStorage.setItem("bm_locale", "fr");
    renderDialog();
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
  });

  it("stays closed when a valid preference is already stored", async () => {
    window.localStorage.setItem("bm_locale", "es");
    renderDialog();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("selecting English writes bm_locale=en and navigates to the English route", async () => {
    const user = userEvent.setup();
    renderDialog();
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: /English \(EN\)/i }));

    expect(window.localStorage.getItem("bm_locale")).toBe("en");
    expect(pushMock).toHaveBeenCalledWith("/en");
  });

  it("selecting Spanish writes bm_locale=es and does not navigate away from /es", async () => {
    const user = userEvent.setup();
    renderDialog();
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: /Español \(ES\)/i }));

    expect(window.localStorage.getItem("bm_locale")).toBe("es");
    expect(pushMock).not.toHaveBeenCalled();
  });

  it("dismissing (close button) defaults to Spanish and records 'es'", async () => {
    const user = userEvent.setup();
    renderDialog();
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: /Cerrar selector de idioma/i }));

    expect(window.localStorage.getItem("bm_locale")).toBe("es");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("dismissing via Escape defaults to Spanish and closes the dialog", async () => {
    const user = userEvent.setup();
    renderDialog();
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

    await user.keyboard("{Escape}");

    expect(window.localStorage.getItem("bm_locale")).toBe("es");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  describe("query and hash fragment preservation", () => {
    it("selecting English from a Spanish route with query+hash preserves both on navigation", async () => {
      pathnameMock.mockReturnValue("/es/servicios/carga-aerea");
      window.history.pushState({}, "", "/es/servicios/carga-aerea?source=p1#details");
      const user = userEvent.setup();
      renderDialog("es");
      await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

      await user.click(screen.getByRole("button", { name: /English \(EN\)/i }));

      expect(pushMock).toHaveBeenCalledWith("/en/services/air-freight?source=p1#details");
    });
  });

  describe("dismissal from an English route", () => {
    it("dismissing with the close button from /en?source=qa#details stores es and navigates to the Spanish equivalent, preserving query+hash", async () => {
      pathnameMock.mockReturnValue("/en");
      window.history.pushState({}, "", "/en?source=qa#details");
      const user = userEvent.setup();
      renderDialog("en");
      await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

      await user.click(screen.getByRole("button", { name: /Close language selector/i }));

      expect(window.localStorage.getItem("bm_locale")).toBe("es");
      expect(pushMock).toHaveBeenCalledWith("/es?source=qa#details");
    });

    it("dismissing with Escape from /en?source=qa#details stores es and navigates to the Spanish equivalent, preserving query+hash", async () => {
      pathnameMock.mockReturnValue("/en");
      window.history.pushState({}, "", "/en?source=qa#details");
      const user = userEvent.setup();
      renderDialog("en");
      await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

      await user.keyboard("{Escape}");

      expect(window.localStorage.getItem("bm_locale")).toBe("es");
      expect(pushMock).toHaveBeenCalledWith("/es?source=qa#details");
    });

    it("dismissing while already on a Spanish route does not navigate", async () => {
      pathnameMock.mockReturnValue("/es");
      window.history.pushState({}, "", "/es?source=qa#details");
      const user = userEvent.setup();
      renderDialog("es");
      await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());

      await user.keyboard("{Escape}");

      expect(window.localStorage.getItem("bm_locale")).toBe("es");
      expect(pushMock).not.toHaveBeenCalled();
    });
  });
});
