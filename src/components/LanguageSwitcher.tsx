import { useEffect, useState } from "react";

const LANGS = [
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
] as const;
type Lang = string;
const KEY = "tm-lang";

function setCookie(lang: Lang) {
  const host = window.location.hostname;
  const expire = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
  for (const d of ["", `;domain=${host}`, `;domain=.${host}`]) {
    document.cookie = `googtrans=;path=/;${expire}${d}`;
  }
  if (lang !== "en") document.cookie = `googtrans=/en/${lang};path=/`;
}

function detect(): Lang {
  const saved = localStorage.getItem(KEY) as Lang | null;
  if (saved && LANGS.some((l) => l.code === saved)) return saved;
  if (saved) return saved;
  const raw = (navigator.language || "en").toLowerCase();
  if (raw.startsWith("zh")) return raw.includes("tw") || raw.includes("hk") ? "zh-TW" : "zh-CN";
  return raw.split("-")[0] || "en";
}

export function LanguageSwitcher() {
  const [lang, setLang] = useState<Lang>("en");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const l = detect();
    setLang(l);
    setCookie(l);
    const w = window as unknown as Record<string, unknown>;
    w["googleTranslateElementInit"] = () => {
      const g = (w["google"] as any)?.translate;
      if (g) new g.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    };
    if (!document.getElementById("gt-script")) {
      const s = document.createElement("script");
      s.id = "gt-script";
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  const choose = (l: Lang) => {
    localStorage.setItem(KEY, l);
    setCookie(l);
    window.location.reload();
  };
  const current = LANGS.find((l) => l.code === lang) ?? { code: lang, flag: "🌐", label: lang };

  return (
    <div className="notranslate fixed bottom-4 left-4 z-[60]" translate="no">
      <div id="google_translate_element" className="hidden" />
      {open && (
        <div className="mb-2 overflow-hidden rounded-xl border border-border bg-background shadow-lg">
          {LANGS.map((l) => (
            <button key={l.code} type="button" onClick={() => choose(l.code)}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-foreground hover:bg-muted">
              <span>{l.flag}</span>{l.label}
            </button>
          ))}
        </div>
      )}
      <button type="button" aria-label="Change language" onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 rounded-full border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-lg">
        <span>{current.flag}</span>{current.code.toUpperCase()}
      </button>
    </div>
  );
}
