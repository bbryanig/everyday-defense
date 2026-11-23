import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const LANGS = [
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
] as const;
type Lang = string;
export const LANGUAGE_STORAGE_KEY = "tm-lang";

function setCookie(lang: Lang) {
  const host = window.location.hostname;
  const expire = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
  for (const d of ["", `;domain=${host}`, `;domain=.${host}`]) {
    document.cookie = `googtrans=;path=/;${expire}${d}`;
  }
  if (lang !== "en") document.cookie = `googtrans=/en/${lang};path=/`;
}

function browserLanguage(): Lang {
  const raw = (navigator.language || "en").toLowerCase();
  if (raw.startsWith("zh")) return raw.includes("tw") || raw.includes("hk") ? "zh-TW" : "zh-CN";
  return raw.split("-")[0] || "en";
}

function detect(): Lang {
  return localStorage.getItem(LANGUAGE_STORAGE_KEY) || browserLanguage();
}

export function resetBrowserLanguage(reload = () => window.location.reload()) {
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  setCookie(browserLanguage());
  reload();
}

export function LanguageSwitcher() {
  const [lang, setLang] = useState<Lang>("en");
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const sync = () => setDialogOpen(Boolean(document.querySelector('[role="dialog"][data-state="open"]')));
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
    sync();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const l = detect();
    setLang(l);
    setCookie(l);
    let disposed = false;
    let debounce: ReturnType<typeof setTimeout> | undefined;
    let lastApply = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const apply = () => {
      if (disposed || l === "en") return;
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (!combo || !Array.from(combo.options).some((option) => option.value === l)) return;
      // The cookie alone is not a translation command, especially after SPA navigation.
      lastApply = Date.now();
      // Google ignores a repeated selection. Restore the source first so newly
      // mounted content is included in the next pass, rather than only updating the badge.
      if (combo.value === l) {
        combo.value = "en";
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
      combo.value = l;
      combo.dispatchEvent(new Event("change", { bubbles: true }));
    };
    const schedule = () => {
      clearTimeout(debounce);
      debounce = setTimeout(apply, 350);
    };
    const observer = new MutationObserver((mutations) => {
      if (Date.now() - lastApply < 1200) return;
      const contentAdded = mutations.some((mutation) => Array.from(mutation.addedNodes).some((node) => {
        const element = node instanceof Element ? node : node.parentElement;
        if (!element || !element.closest("main") || element.closest(".notranslate, .skiptranslate, font, #google_translate_element, script, style") || element.querySelector("font")) return false;
        return Boolean(node.textContent?.trim());
      }));
      if (contentAdded) schedule();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    type TranslateWindow = Window & {
      google?: { translate?: { TranslateElement: new (options: { pageLanguage: string; autoDisplay: boolean }, id: string) => unknown } };
      googleTranslateElementInit?: () => void;
    };
    const w = window as TranslateWindow;
    const initialize = () => {
      if (disposed) return;
      if (!document.querySelector(".goog-te-combo") && w.google?.translate) {
        new w.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
      }
      schedule();
    };
    w.googleTranslateElementInit = initialize;
    if (!document.getElementById("gt-script")) {
      const s = document.createElement("script");
      s.id = "gt-script";
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    }
    initialize();
    let readinessChecks = 0;
    const readiness = setInterval(() => {
      readinessChecks += 1;
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (combo && Array.from(combo.options).some((option) => option.value === l)) {
        apply();
        clearInterval(readiness);
      } else if (readinessChecks >= 20) {
        clearInterval(readiness);
      } else {
        initialize();
      }
    }, 1000);
    // Retry after delayed member verification, widget initialization and route mounting.
    for (const delay of [800, 2200, 4500]) timers.push(setTimeout(apply, delay));
    window.addEventListener("online", initialize);
    return () => {
      disposed = true;
      observer.disconnect();
      clearInterval(readiness);
      clearTimeout(debounce);
      timers.forEach(clearTimeout);
      window.removeEventListener("online", initialize);
      if (w.googleTranslateElementInit === initialize) delete w.googleTranslateElementInit;
    };
  }, [pathname]);

  const choose = (l: Lang) => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, l);
    setCookie(l);
    window.location.reload();
  };
  const current = LANGS.find((l) => l.code === lang) ?? { code: lang, flag: "🌐", label: lang };

  return (
    <>
      <div id="google_translate_element" className="fixed -left-[10000px] top-0 h-px w-px overflow-hidden" aria-hidden="true" />
    <div hidden={dialogOpen} className="language-switcher notranslate fixed right-4 top-[calc(4.25rem+env(safe-area-inset-top))] z-[60]" translate="no">
      {open && (
        <div className="absolute right-0 top-full mt-2 min-w-36 overflow-hidden rounded-lg border border-border bg-background shadow-lg">
          {LANGS.map((l) => (
            <Button variant="ghost" key={l.code} type="button" onClick={() => choose(l.code)}
              className="flex h-11 w-full justify-start gap-2 rounded-none px-3 py-2 text-left text-sm text-foreground hover:bg-muted">
              <span>{l.flag}</span>{l.label}
            </Button>
          ))}
          <Button variant="ghost" type="button" onClick={() => resetBrowserLanguage()}
            className="flex h-11 w-full justify-start gap-2 rounded-none border-t border-border px-3 py-2 text-left text-sm text-foreground hover:bg-muted">
            <span>🌐</span>Auto (browser)
          </Button>
        </div>
      )}
      <Button variant="outline" type="button" aria-label="Change language" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-1 rounded-full border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-lg">
        <span>{current.flag}</span>{current.code.toUpperCase()}
      </Button>
    </div>
    </>
  );
}
