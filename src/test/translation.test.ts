import { afterEach, describe, expect, it, vi } from "vitest";
import { initializeTranslation, setTranslationCookie, type TranslateWindow } from "@/lib/translation";

afterEach(() => {
  document.body.replaceChildren();
  delete (window as TranslateWindow).google;
  delete (window as TranslateWindow).googleTranslateElementInit;
  setTranslationCookie("en");
});

describe("translation initialization", () => {
  it("downloads no script and creates no widget for English", () => {
    const ready = vi.fn();
    initializeTranslation("en", ready);
    expect(document.querySelector("#gt-script")).toBeNull();
    expect(ready).not.toHaveBeenCalled();
  });
  it("writes the selected language cookie and clears it for English", () => {
    setTranslationCookie("pt");
    expect(document.cookie).toContain("googtrans=/en/pt");
    setTranslationCookie("en");
    expect(document.cookie).not.toContain("googtrans=");
  });
  it("creates one async script and permits a retry after a download error", () => {
    initializeTranslation("pt");
    initializeTranslation("pt");
    const script = document.querySelector<HTMLScriptElement>("#gt-script");
    expect(document.querySelectorAll("#gt-script")).toHaveLength(1);
    expect(script?.async).toBe(true);
    expect(script?.src).toBe("https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit");
    script?.dispatchEvent(new Event("error"));
    expect(document.getElementById("gt-script")).toBeNull();
    initializeTranslation("pt");
    expect(document.querySelectorAll("#gt-script")).toHaveLength(1);
  });
  it("constructs the widget once across repeated initialization and callbacks", () => {
    const element = document.createElement("div");
    element.id = "google_translate_element";
    document.body.append(element);
    const construct = vi.fn();
    class TranslateElement { constructor() { construct(); } }
    (window as TranslateWindow).google = { translate: { TranslateElement } };
    initializeTranslation("pt");
    initializeTranslation("pt");
    (window as TranslateWindow).googleTranslateElementInit?.();
    expect(construct).toHaveBeenCalledTimes(1);
    expect(element.dataset['initialized']).toBe("true");
  });
});