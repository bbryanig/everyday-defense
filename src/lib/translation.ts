export type TranslateWindow = Window & {
  google?: { translate?: { TranslateElement: new (options: { pageLanguage: string; autoDisplay: boolean }, id: string) => unknown } };
  googleTranslateElementInit?: () => void;
};

/** Call only after hydration or from a browser event handler. */
export function setTranslationCookie(language: string) {
  if (typeof window === "undefined" || !/^[a-z]{2,3}(?:-[a-zA-Z]{2,4})?$/.test(language)) return;
  const host = window.location.hostname;
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
  for (const domain of ["", `;domain=${host}`, `;domain=.${host}`]) {
    document.cookie = `googtrans=;path=/;${expired};SameSite=Lax${domain}`;
  }
  if (language !== "en") document.cookie = `googtrans=/en/${language};path=/;SameSite=Lax`;
}

/** English is a zero-script path. Failed downloads are removable and retryable. */
export function initializeTranslation(language: string, onReady: (created: boolean) => void = () => {}) {
  if (typeof window === "undefined" || language === "en") return;
  setTranslationCookie(language);
  const w = window as TranslateWindow;
  const initializeWidget = () => {
    const element = document.getElementById("google_translate_element");
    if (!element) return;
    if (element.dataset['initialized'] === "true" || document.querySelector(".goog-te-combo")) {
      element.dataset['initialized'] = "true";
      onReady(false);
      return;
    }
    if (!w.google?.translate) return;
    element.dataset['initialized'] = "true";
    try {
      new w.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, element.id);
      onReady(true);
    } catch {
      delete element.dataset['initialized'];
    }
  };
  w.googleTranslateElementInit = initializeWidget;
  initializeWidget();
  if (w.google?.translate || document.getElementById("gt-script")) return;
  const script = document.createElement("script");
  script.id = "gt-script";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  script.addEventListener("error", () => script.remove(), { once: true });
  document.body.appendChild(script);
}