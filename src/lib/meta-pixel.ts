// Meta Pixel (Facebook) base tag.
//
// One install for the whole site, without country-based restrictions.
export const META_PIXEL_ID = "1146926887691281";

const BASE_SCRIPT_ID = "meta-pixel-base";
const FBEVENTS_SRC = "https://connect.facebook.net/en_US/fbevents.js";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  push?: unknown;
  loaded?: boolean;
  version?: string;
  queue?: unknown[][];
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    __psdMetaPixelLoaded?: boolean;
  }
}

/** Meta's base queue: keeps push, _fbq, loaded, version and the call queue. */
function createBaseQueue(): Fbq {
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod.apply(fbq, args);
    } else {
      (fbq.queue ??= []).push(args);
    }
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  return fbq;
}

function installBaseSnippet(): void {
  if (window._fbq) return;

  const fbq = createBaseQueue();
  window.fbq = fbq;
  window._fbq = fbq;

  if (document.getElementById(BASE_SCRIPT_ID)) return;

  const script = document.createElement("script");
  script.id = BASE_SCRIPT_ID;
  script.async = true;
  script.src = FBEVENTS_SRC;
  (document.head || document.documentElement).appendChild(script);
}

/**
 * Loads the Meta Pixel and reports the page view.
 * Does not consult or restrict the visitor's country.
 */
export async function loadMetaPixel(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (window.__psdMetaPixelLoaded) return true;

  window.__psdMetaPixelLoaded = true;
  installBaseSnippet();
  window.fbq?.("init", META_PIXEL_ID, {}, { agent: "lovable" });
  window.fbq?.("track", "PageView");
  return true;
}
