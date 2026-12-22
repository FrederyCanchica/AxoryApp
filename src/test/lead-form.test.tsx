import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Toaster } from "@/components/ui/sonner";
import { LeadMagnet } from "@/components/site/LeadMagnet";
import { I18nProvider } from "@/lib/i18n";

const fetchMock = vi.fn();

const setup = (values: Record<string, string>) => {
  const { container } = render(
    <I18nProvider>
      <MemoryRouter>
        <LeadMagnet />
        <Toaster />
      </MemoryRouter>
    </I18nProvider>,
  );
  const form = container.querySelector("form")!;
  for (const [name, value] of Object.entries(values)) {
    fireEvent.change(form.elements.namedItem(name) as HTMLInputElement, { target: { value } });
  }
  fireEvent.submit(form);
};

const valid = { name: "Ana", email: "ana@example.com", business: "Frutería", message: "Quiero una web" };

describe("formulario de contacto", () => {
  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
  });

  it("envía el lead sin el campo trampa", async () => {
    setup(valid);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ ...valid, source: "audit_form" });
    expect(body).not.toHaveProperty("hp_check");
  });

  it("muestra los errores en español y no envía", async () => {
    setup({ ...valid, message: "ab" });
    expect(await screen.findByText("Cuéntanos un poco más en el mensaje.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("descarta los envíos de bots", () => {
    setup({ ...valid, hp_check: "spam" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
