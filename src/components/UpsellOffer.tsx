import { useEffect, useRef, useState } from "react";

type FunnelCallbacks = {
  onLoad: (data?: unknown) => void;
  onLoadDataError: (data?: unknown) => void;
};

declare global {
  interface Window {
    checkoutElements?: {
      init: (kind: string, options: FunnelCallbacks) => { mount: (selector: string) => void };
    };
  }
}

export type UpsellOfferProps = {
  eyebrow: string;
  headline: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  checklist: string[];
  price: string;
};

const WIDGET_SRC = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
const WIDGET_ID = "hotmart-sales-funnel";
const FRAME_TITLE = "Hotmart secure sales funnel";

function normalizeQuery(query: string) {
  return query === "?" || query === "?undefined" ? "" : query;
}

// Read only at first client mount. Tracking-only visits are not purchase links.
export function readFunnelQuery(host: Pick<Window, "top" | "location">): string {
  try {
    return normalizeQuery(host.top?.location.search ?? "") || normalizeQuery(host.location.search);
  } catch {
    return normalizeQuery(host.location.search);
  }
}

function hasCheckoutQuery(query: string) {
  const params = new URLSearchParams(query);
  return ["key", "hfid", "fsid", "fsp"].some((key) => {
    const value = params.get(key);
    return !!value && value !== "undefined" && value !== "null";
  });
}

export function HotmartFunnelWidget() {
  const target = useRef<HTMLDivElement>(null);
  const originalQuery = useRef<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "missing" | "ready" | "error">("loading");

  useEffect(() => {
    originalQuery.current ??= readFunnelQuery(window);
    const query = originalQuery.current;
    const node = target.current;
    if (!node) return;
    if (!hasCheckoutQuery(query)) {
      // Without this id, the SDK's own auto-mount cannot create an invalid iframe.
      node.removeAttribute("id");
      setStatus("missing");
      return;
    }
    node.id = WIDGET_ID;
    node.replaceChildren();
    setStatus("loading");
    let disposed = false;
    let settled = false;
    let failed = false;
    let mounted = false;
    let script: HTMLScriptElement | undefined;
    const sdkListeners: Array<{ listener: EventListenerOrEventListenerObject; options?: boolean | AddEventListenerOptions }> = [];
    const expectedSrc = `https://pay.hotmart.com/funnel${query}`;
    const protectFrame = () => {
      for (const frame of node.querySelectorAll("iframe")) {
        frame.classList.add("hotmart-funnel-frame");
        frame.title = FRAME_TITLE;
        frame.style.minWidth = "0";
        frame.style.maxWidth = "100%";
        if (frame.getAttribute("src") !== expectedSrc) frame.setAttribute("src", expectedSrc);
      }
    };
    const observer = new MutationObserver(() => {
      // Disconnect while restoring attributes to avoid self-triggered loops.
      observer.disconnect();
      if (!disposed) { protectFrame(); observe(); }
    });
    const observe = () => observer.observe(node, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "class", "title"] });
    const removeSdkListeners = () => {
      for (const { listener, options } of sdkListeners) window.removeEventListener("message", listener, options);
      sdkListeners.length = 0;
    };
    const fail = () => {
      if (disposed || failed) return;
      failed = true;
      settled = true;
      clearTimeout(timer);
      observer.disconnect();
      removeSdkListeners();
      node.replaceChildren();
      if (script && !window.checkoutElements) {
        script.dataset["hotmartFailed"] = "true";
        script.remove();
      }
      setStatus("error");
    };
    const timer = setTimeout(fail, 15_000);
    const onLoad = () => {
      if (disposed || settled) return;
      protectFrame();
      settled = true;
      clearTimeout(timer);
      setStatus("ready");
    };
    const mount = () => {
      if (disposed || settled || mounted) return;
      if (!window.checkoutElements) return fail();
      mounted = true;
      observe();
      // The official SDK registers an anonymous message listener and has no destroy API.
      // Capture only registrations during synchronous init/mount, restoring the method immediately.
      const add = window.addEventListener;
      window.addEventListener = function(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) {
        if (type === "message") sdkListeners.push({ listener, ...(options === undefined ? {} : { options }) });
        add.call(window, type, listener, options);
      };
      try {
        window.checkoutElements.init("salesFunnel", { onLoad, onLoadDataError: fail }).mount(`#${WIDGET_ID}`);
        if (!disposed && !(settled && !node.childElementCount)) protectFrame();
      } catch {
        fail();
      } finally {
        window.addEventListener = add;
      }
    };
    const onScriptError = () => fail();
    const existing = [...document.querySelectorAll<HTMLScriptElement>(`script[src="${WIDGET_SRC}"]`)];
    const reusable = existing.find((tag) => tag.dataset["hotmartFailed"] !== "true");
    for (const tag of existing) if (tag !== reusable || tag.dataset["hotmartFailed"] === "true") tag.remove();
    if (window.checkoutElements) {
      mount();
    } else {
      script = reusable ?? document.createElement("script");
      script.src = WIDGET_SRC;
      script.async = true;
      script.addEventListener("load", mount);
      script.addEventListener("error", onScriptError);
      if (!reusable) document.head.appendChild(script);
    }
    return () => {
      disposed = true;
      clearTimeout(timer);
      observer.disconnect();
      removeSdkListeners();
      script?.removeEventListener("load", mount);
      script?.removeEventListener("error", onScriptError);
      // Keep successfully loaded SDKs for the next offer, remove abandoned downloads.
      if (script && !window.checkoutElements) script.remove();
      node.replaceChildren();
      node.removeAttribute("id");
    };
  }, [attempt]);

  return (
    <div className="mt-8 min-w-0">
      <div ref={target} className="min-w-0" aria-busy={status === "loading"} />
      {status === "loading" && <p role="status" className="py-6 text-center text-neutral-300">Loading secure offer buttons…</p>}
      {status === "ready" && <p role="status" className="sr-only">Secure offer buttons ready</p>}
      {status === "missing" && (
        <p role="status" className="rounded-xl border border-neutral-700 p-4 text-center text-white">
          This offer opens only through your Hotmart post-purchase link. Please return to the confirmation page for your purchase.
        </p>
      )}
      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-600 bg-neutral-950 p-4 text-center">
          <p className="text-base text-white">The secure offer buttons could not load. Please try again.</p>
          <button type="button" onClick={() => setAttempt((value) => value + 1)} className="mt-3 rounded-lg bg-red-700 px-6 py-3 text-base font-bold text-white hover:bg-red-600">
            Try loading again
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Post-purchase offer page: black background, red wait bar. On phones the
 * image, price and Hotmart decision buttons come right after the headline so
 * the buyer never has to scroll past the details to answer; on desktop they
 * sit in the right column.
 */
export function UpsellOffer({ eyebrow, headline, image, imageAlt, paragraphs, checklist, price }: UpsellOfferProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="bg-red-700 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white">
        Wait! Your order is not complete yet — do not close or refresh this page
      </div>

      <main className="mx-auto grid w-full max-w-6xl gap-x-14 gap-y-8 px-5 py-10 sm:py-14 lg:grid-cols-2">
        <div className="lg:col-start-1 lg:row-start-1">
          <span className="inline-block rounded-full border border-red-600 px-4 py-1 text-xs font-bold uppercase tracking-widest text-red-500">
            {eyebrow}
          </span>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">{headline}</h1>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <img src={image} alt={imageAlt} width={900} height={900} className="h-auto w-full rounded-2xl shadow-2xl" />
          <p className="mt-8 text-center text-5xl font-extrabold">{price}</p>
          <p className="mt-2 text-center text-sm text-neutral-400">One-time payment · added to your order in 1 click</p>
          <HotmartFunnelWidget />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <div className="space-y-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {checklist.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-base">
                <span aria-hidden className="mt-0.5 font-bold text-red-500">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
