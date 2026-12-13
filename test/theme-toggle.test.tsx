import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import ThemeToggle from "../app/components/ThemeToggle";

afterEach(() => {
  vi.restoreAllMocks();
  delete document.documentElement.dataset.theme;
  localStorage.removeItem("portfolio-theme");
});

it("switches between day and night with the keyboard and remembers the choice", async () => {
  const user = userEvent.setup();
  render(<ThemeToggle />);
  const button = screen.getByRole("button", { name: "Night mode" });
  expect(button).toHaveAttribute("aria-pressed", "false");

  await user.tab();
  await user.keyboard("{Enter}");
  expect(button).toHaveAttribute("aria-pressed", "true");
  expect(document.documentElement.dataset.theme).toBe("night");
  expect(localStorage.getItem("portfolio-theme")).toBe("night");

  await user.keyboard(" ");
  expect(button).toHaveAttribute("aria-pressed", "false");
  expect(document.documentElement.dataset.theme).toBe("day");
  expect(localStorage.getItem("portfolio-theme")).toBe("day");
});

it("reflects a restored night theme and still works when storage is blocked", async () => {
  document.documentElement.dataset.theme = "night";
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Storage blocked", "SecurityError");
  });
  const user = userEvent.setup();
  render(<ThemeToggle />);
  const button = screen.getByRole("button", { name: "Night mode", pressed: true });
  await user.click(button);
  expect(document.documentElement.dataset.theme).toBe("day");
  expect(button).toHaveAttribute("aria-pressed", "false");
});
