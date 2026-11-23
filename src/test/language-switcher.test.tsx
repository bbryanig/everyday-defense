import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageSwitcher, LANGUAGE_STORAGE_KEY, resetBrowserLanguage } from "@/components/LanguageSwitcher";

const location = vi.hoisted(() => ({ pathname: "/app" }));
vi.mock("@tanstack/react-router", () => ({
  useRouterState: ({ select }: { select: (state: { location: { pathname: string } }) => string }) => select({ location }),
}));

describe("language application", () => {
  let combo: HTMLSelectElement;
  let changed: ReturnType<typeof vi.fn<() => void>>;
  beforeEach(() => {
    vi.useFakeTimers();
    location.pathname = "/app";
    localStorage.setItem("tm-lang", "pt");
    combo = document.createElement("select");
    combo.className = "goog-te-combo";
    for (const language of ["en", "pt"]) {
      const option = document.createElement("option");
      option.value = language;
      combo.append(option);
    }
    changed = vi.fn<() => void>();
    combo.addEventListener("change", changed);
    document.body.append(combo);
  });
  afterEach(() => {
    cleanup();
    document.body.replaceChildren();
    localStorage.clear();
    vi.useRealTimers();
  });
  it("commands the widget to apply the saved language", async () => {
    render(<LanguageSwitcher />);
    await act(async () => { await vi.advanceTimersByTimeAsync(400); });
    expect(combo.value).toBe("pt");
    expect(changed).toHaveBeenCalled();
  });
  it("Auto clears the saved choice, sets Portuguese from the browser and reloads", () => {
    vi.spyOn(navigator, "language", "get").mockReturnValue("pt-BR");
    localStorage.setItem(LANGUAGE_STORAGE_KEY, "de");
    const reload = vi.fn();
    resetBrowserLanguage(reload);
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBeNull();
    expect(document.cookie).toContain("googtrans=/en/pt");
    expect(reload).toHaveBeenCalledTimes(1);
    vi.restoreAllMocks();
  });
  it("hides the control while the plan popup is open and restores it on close", async () => {
    const view = render(<LanguageSwitcher />);
    const button = view.getByRole("button", { name: "Change language" });
    const dialog = document.createElement("div");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("data-state", "open");
    await act(async () => { document.body.append(dialog); });
    expect(button).not.toBeVisible();
    await act(async () => { dialog.remove(); });
    expect(button).toBeVisible();
  });
  it("reapplies translation to delayed member content without a page reload", async () => {
    render(<LanguageSwitcher />);
    await act(async () => { await vi.advanceTimersByTimeAsync(6000); });
    changed.mockClear();
    await act(async () => {
      const main = document.createElement("main");
      main.append(document.createTextNode("New member content"));
      document.body.append(main);
      await vi.advanceTimersByTimeAsync(400);
    });
    expect(changed).toHaveBeenCalledTimes(2);
  });
  it("reapplies the selected language on member navigation", async () => {
    const view = render(<LanguageSwitcher />);
    await act(async () => { await vi.advanceTimersByTimeAsync(6000); });
    changed.mockClear();
    location.pathname = "/app/library";
    view.rerender(<LanguageSwitcher />);
    await act(async () => { await vi.advanceTimersByTimeAsync(400); });
    expect(combo.value).toBe("pt");
    expect(changed).toHaveBeenCalledTimes(2);
  });
});