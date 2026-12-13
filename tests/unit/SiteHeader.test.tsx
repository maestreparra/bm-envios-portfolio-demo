import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import SiteHeader from "@/components/layout/SiteHeader";
import esMessages from "@/messages/es.json";

const pushMock = vi.fn();
const pathnameMock = vi.fn<() => string>(() => "/es/servicios/carga-aerea");

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  usePathname: () => pathnameMock(),
}));

function renderHeader() {
  return render(
    <NextIntlClientProvider locale="es" messages={esMessages}>
      <SiteHeader locale="es" />
    </NextIntlClientProvider>,
  );
}

describe("SiteHeader locale switch", () => {
  beforeEach(() => {
    window.localStorage.clear();
    pushMock.mockClear();
    pathnameMock.mockReturnValue("/es/servicios/carga-aerea");
    window.history.pushState({}, "", "/es/servicios/carga-aerea");
  });

  it("preserves query string when switching locale from the header menu", async () => {
    window.history.pushState({}, "", "/es/servicios/carga-aerea?source=p1");
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: /Cambiar idioma/i }));
    await user.click(screen.getByRole("option", { name: /English/i }));

    expect(pushMock).toHaveBeenCalledWith("/en/services/air-freight?source=p1");
  });

  it("preserves both query string and hash fragment when switching locale from the header menu", async () => {
    window.history.pushState({}, "", "/es/servicios/carga-aerea?source=p1#details");
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: /Cambiar idioma/i }));
    await user.click(screen.getByRole("option", { name: /English/i }));

    expect(pushMock).toHaveBeenCalledWith("/en/services/air-freight?source=p1#details");
  });

  it("preserves a hash-only fragment with no query string", async () => {
    window.history.pushState({}, "", "/es/servicios/carga-aerea#details");
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: /Cambiar idioma/i }));
    await user.click(screen.getByRole("option", { name: /English/i }));

    expect(pushMock).toHaveBeenCalledWith("/en/services/air-freight#details");
  });

  it("does not navigate when selecting the already-active locale", async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: /Cambiar idioma/i }));
    await waitFor(() => expect(screen.getByRole("option", { name: /Español/i })).toBeInTheDocument());
    await user.click(screen.getByRole("option", { name: /Español/i }));

    expect(pushMock).not.toHaveBeenCalled();
  });
});
