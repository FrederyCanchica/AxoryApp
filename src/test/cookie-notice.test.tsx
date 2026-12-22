import { beforeEach, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CookieNotice } from "@/components/site/CookieNotice";

const show = () => render(<MemoryRouter><CookieNotice /></MemoryRouter>);

beforeEach(() => localStorage.clear());

it("sale en la primera visita y no vuelve a salir tras cerrarlo", () => {
  const { unmount } = show();
  fireEvent.click(screen.getByRole("button", { name: "Entendido" }));
  expect(screen.queryByText(/cookies técnicas/)).toBeNull();
  unmount();
  show();
  expect(screen.queryByText(/cookies técnicas/)).toBeNull();
});
