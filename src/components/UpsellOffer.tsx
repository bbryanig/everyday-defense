import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    checkoutElements?: {
      init: (kind: string) => { mount: (selector: string) => void };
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
const MAX_ATTEMPTS = 3;

/**
 * Hotmart Sales Funnel widget (YES/NO decision buttons). Loads the official
 * script once, mounts exactly one widget, retries a failed download and tells
 * the buyer to refresh if Hotmart cannot be reached.
 */
export function HotmartFunnelWidget() {
  const target = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let script: HTMLScriptElement | null = null;
    const node = target.current;

    const mount = () => {
      if (disposed || !node || node.childElementCount > 0) return;
      try {
        if (!window.checkoutElements) throw new Error("Hotmart widget unavailable");
        window.checkoutElements.init("salesFunnel").mount(`#${WIDGET_ID}`);
        setFailed(false);
      } catch {
        setFailed(true);
      }
    };

    const load = (attempt: number) => {
      if (disposed) return;
      if (window.checkoutElements) return mount();
      // A leftover tag without the global means an earlier download failed: start clean.
      document.querySelectorAll(`script[src="${WIDGET_SRC}"]`).forEach((old) => old.remove());
      script = document.createElement("script");
      script.src = WIDGET_SRC;
      script.async = true;
      script.onload = mount;
      script.onerror = () => {
        script?.remove();
        if (disposed) return;
        if (attempt >= MAX_ATTEMPTS) return setFailed(true);
        timer = setTimeout(() => load(attempt + 1), 1000 * attempt);
      };
      document.head.appendChild(script);
    };

    load(1);
    return () => {
      disposed = true;
      if (timer) clearTimeout(timer);
      if (script) {
        script.onload = null;
        script.onerror = null;
      }
      node?.replaceChildren();
    };
  }, []);

  return (
    <div className="mt-8">
      <link rel="preload" as="script" href={WIDGET_SRC} />
      <div id={WIDGET_ID} ref={target} className="min-h-[120px]" />
      {failed && (
        <div role="alert" className="mt-4 rounded-xl border border-red-600 bg-neutral-950 p-4 text-center">
          <p className="text-base text-white">The offer buttons could not load. Refresh this page to try again.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-3 rounded-lg bg-red-700 px-6 py-3 text-base font-bold text-white hover:bg-red-600"
          >
            Refresh page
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
