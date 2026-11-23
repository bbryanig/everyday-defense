import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { initializeTranslation, setTranslationCookie, type TranslateWindow } from "@/lib/translation";

const LANGS = [
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
] as const;
type Lang = string;
export const LANGUAGE_STORAGE_KEY = "tm-lang";

function browserLanguage(): Lang {
  const raw = (navigator.language || "en").toLowerCase();
  if (raw.startsWith("zh")) return raw.includes("tw") || raw.includes("hk") ? "zh-TW" : "zh-CN";
  return raw.split("-")[0] || "en";
}

function detect(): Lang {
  try { return localStorage.getItem(LANGUAGE_STORAGE_KEY) || browserLanguage(); }
  catch { return browserLanguage(); }
}

export function resetBrowserLanguage(reload = () => window.location.reload()) {
  localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  setTranslationCookie(browserLanguage());
  reload();
}

export function LanguageSwitcher() {
  const [lang, setLang] = useState<Lang>("en");
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const scheduleTranslation = useRef<() => void>(() => {});
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const previousPath = useRef(pathname);

  useEffect(() => {
    const l = detect();
    setLang(l);
    setTranslationCookie(l);
    let disposed = false;
    let debounce: ReturnType<typeof setTimeout> | undefined;
    let lastApply = -Infinity;
    let applied = false;
    let pendingContent = false;
    let readiness: ReturnType<typeof setTimeout> | undefined;
    let readinessChecks = 0;
    let widgetCreatedAt = -Infinity;
    const syncDialog = () => setDialogOpen(Boolean(document.querySelector('[role="dialog"][data-state="open"]')));
    const apply = () => {
      if (disposed || l === "en" || Date.now() - widgetCreatedAt < 350) return false;
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (!combo || !Array.from(combo.options).some((option) => option.value === l)) return false;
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
      applied = true;
      pendingContent = false;
      return true;
    };
    const schedule = () => {
      if (l === "en" || disposed) return;
      pendingContent = true;
      clearTimeout(debounce);
      // Batch real content changes; never blindly retranslate three times per route.
      debounce = setTimeout(apply, Math.max(120, 600 - (Date.now() - lastApply)));
    };
    scheduleTranslation.current = schedule;
    const observer = new MutationObserver((mutations) => {
      const dialogsChanged = mutations.some((mutation) => mutation.type === "attributes" || Array.from(mutation.addedNodes).concat(Array.from(mutation.removedNodes)).some((node) => node instanceof Element && (node.matches('[role="dialog"]') || node.querySelector('[role="dialog"]'))));
      if (dialogsChanged) syncDialog();
      if (l === "en") return;
      // Source restoration is asynchronous; ignore the widget's own follow-up edits.
      if (Date.now() - lastApply < 1200) return;
      const contentAdded = mutations.some((mutation) => Array.from(mutation.addedNodes).some((node) => {
        const element = node instanceof Element ? node : node.parentElement;
        if (!element || element.closest(".notranslate, .skiptranslate, font, #google_translate_element, script, style") || element.querySelector("font")) return false;
        // Include delayed public content, member navigation and portalled dialogs.
        if (!element.closest('main, header, nav, aside, section, footer, [role="dialog"]') && !element.querySelector('main, section, [role="dialog"]')) return false;
        // Text replacements from the translator are not new application content.
        if (mutation.target instanceof Element && mutation.target.closest("font, .skiptranslate")) return false;
        return Boolean(node.textContent?.trim());
      }));
      if (contentAdded) schedule();
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state"] });
    syncDialog();
    const w = window as TranslateWindow;
    const waitForWidget = () => {
      if (disposed || l === "en") return;
      if ((!applied || pendingContent) && apply()) {
        clearTimeout(readiness);
        return;
      }
      if (applied || readinessChecks >= 40) return;
      readinessChecks += 1;
      readiness = setTimeout(waitForWidget, Math.min(100 * readinessChecks, 1000));
    };
    const initialize = () => {
      if (disposed || l === "en") return;
      initializeTranslation(l, (created) => {
        if (disposed) return;
        if (created) widgetCreatedAt = Date.now();
        clearTimeout(readiness);
        readinessChecks = 0;
        waitForWidget();
      });
      clearTimeout(readiness);
      readinessChecks = 0;
      waitForWidget();
    };
    initialize();
    const callback = w.googleTranslateElementInit;
    window.addEventListener("online", initialize);
    return () => {
      disposed = true;
      observer.disconnect();
      clearTimeout(readiness);
      clearTimeout(debounce);
      scheduleTranslation.current = () => {};
      window.removeEventListener("online", initialize);
      if (w.googleTranslateElementInit === callback) delete w.googleTranslateElementInit;
    };
  }, []);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    scheduleTranslation.current();
  }, [pathname]);

  const choose = (l: Lang) => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, l);
    setTranslationCookie(l);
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
        className="flex min-h-11 min-w-11 items-center gap-1 rounded-full border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-lg">
        <span>{current.flag}</span>{current.code.toUpperCase()}
      </Button>
    </div>
    </>
  );
}
