// Meta Pixel (Facebook) base tag.
//
// One install for the whole site, loaded from the root route. It is gated on the
// visitor's region: in regions with ad-tracking consent requirements the tag is
// never loaded, so no browser signal is sent there without a consent banner.

export const META_PIXEL_ID = "1146926887691281";

const TRACE_PATH = "/cdn-cgi/trace";
const TRACE_TIMEOUT_MS = 2000;
const REGION_CACHE_KEY = "psd_visitor_region";
const BASE_SCRIPT_ID = "meta-pixel-base";
const FBEVENTS_SRC = "https://connect.facebook.net/en_US/fbevents.js";

// EU/EEA + United Kingdom: visitors here are not tracked without an explicit choice.
const CONSENT_REGIONS = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "IS", "LI", "NO", "GB", "UK",
]);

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

function readTraceField(text: string, field: string): string | null {
  const match = new RegExp(`(?:^|\\n)${field}=([^\\s]+)`).exec(text);
  return match?.[1] ?? null;
}

/**
 * Resolves the visitor's country once per page visit.
 * Returns null when the region cannot be established — that counts as a
 * consent region, so the pixel stays off.
 */
async function readVisitorRegion(): Promise<string | null> {
  const cached = window.sessionStorage.getItem(REGION_CACHE_KEY);
  if (cached) return cached;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TRACE_TIMEOUT_MS);
    const response = await fetch(TRACE_PATH, { signal: controller.signal, cache: "no-store" });
    clearTimeout(timer);
    if (!response.ok) return null;

    const text = await response.text();
    const loc = readTraceField(text, "loc");
    const host = readTraceField(text, "h");

    if (!loc || loc === "XX" || loc === "T1") return null;
    if (host && host.split(":")[0]?.toLowerCase() !== window.location.hostname.toLowerCase()) {
      return null;
    }

    window.sessionStorage.setItem(REGION_CACHE_KEY, loc);
    return loc;
  } catch {
    return null;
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
 * Resolves false when the visitor is in a consent region or the region is unknown.
 */
export async function loadMetaPixel(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (window.__psdMetaPixelLoaded) return true;

  const region = await readVisitorRegion();
  if (region === null || CONSENT_REGIONS.has(region)) return false;

  window.__psdMetaPixelLoaded = true;
  installBaseSnippet();
  window.fbq?.("init", META_PIXEL_ID, {}, { agent: "lovable" });
  window.fbq?.("track", "PageView");
  return true;
}
