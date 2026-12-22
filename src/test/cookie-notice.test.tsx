import { beforeEach, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const chatScripts = () => document.querySelectorAll('script[src*="botpress"], script[src*="bpcontent"]');

// Módulos nuevos en cada montaje: equivale a volver a cargar la página.
const visit = async () => {
  vi.resetModules();
  const { CookieNotice } = await import("@/components/site/CookieNotice");
  const consent = await import("@/lib/chat-consent");
  const view = render(<MemoryRouter><CookieNotice /></MemoryRouter>);
  return { ...view, ...consent };
};

beforeEach(() => {
  localStorage.clear();
  chatScripts().forEach((s) => s.remove());
});

it("no carga el chat hasta que se acepta, y lo recuerda en la siguiente visita", async () => {
  const first = await visit();
  expect(chatScripts()).toHaveLength(0);
  fireEvent.click(screen.getByRole("button", { name: "Aceptar" }));
  expect(chatScripts()).toHaveLength(2);
  first.unmount();

  chatScripts().forEach((s) => s.remove());
  await visit();
  expect(chatScripts()).toHaveLength(2);
  expect(screen.queryByRole("region")).toBeNull();
});

it("al rechazar no carga nada, borra los datos del chat y permite cambiar de opinión", async () => {
  localStorage.setItem("bp-webchat-x", "1");
  const { openCookieSettings } = await visit();
  fireEvent.click(screen.getByRole("button", { name: "Rechazar" }));
  expect(chatScripts()).toHaveLength(0);
  expect(localStorage.getItem("bp-webchat-x")).toBeNull();
  expect(screen.queryByRole("region")).toBeNull();

  act(() => openCookieSettings());
  fireEvent.click(screen.getByRole("button", { name: "Aceptar" }));
  expect(chatScripts()).toHaveLength(2);
});
