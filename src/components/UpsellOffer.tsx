import { useEffect } from "react";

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

/**
 * Post-purchase offer page in Bryan's upsell pattern
 * (thetrainingmethod.lovable.app/upsell-1): black background, red wait bar,
 * two columns — left: pill eyebrow, left-aligned headline, paragraphs,
 * checklist cards; right: image, big price, payment line, Hotmart widget.
 */
export function UpsellOffer({ eyebrow, headline, image, imageAlt, paragraphs, checklist, price }: UpsellOfferProps) {
  useEffect(() => {
    const mount = () => {
      try {
        window.checkoutElements?.init("salesFunnel").mount("#hotmart-sales-funnel");
      } catch {
        /* Hotmart widget unavailable outside a purchase session */
      }
    };
    if (window.checkoutElements) {
      mount();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
    script.async = true;
    script.onload = mount;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="bg-red-700 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white">
        Wait! Your order is not complete yet — do not close or refresh this page
      </div>

      <main className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-10 sm:py-14 lg:grid-cols-2 lg:gap-14">
        <div>
          <span className="inline-block rounded-full border border-red-600 px-4 py-1 text-xs font-bold uppercase tracking-widest text-red-500">
            {eyebrow}
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">{headline}</h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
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

        <div>
          <img src={image} alt={imageAlt} className="w-full rounded-2xl shadow-2xl" />

          <p className="mt-8 text-center text-5xl font-extrabold">{price}</p>
          <p className="mt-2 text-center text-sm text-neutral-400">
            One-time payment · added to your order in 1 click
          </p>

          {/* Hotmart Sales Funnel widget: YES/NO decision buttons render here */}
          <div id="hotmart-sales-funnel" className="mt-8 min-h-[120px]" />
        </div>
      </main>
    </div>
  );
}
