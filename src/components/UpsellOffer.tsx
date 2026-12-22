import { useEffect } from "react";

import { BrandLogo } from "@/components/Brand";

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
 * Post-purchase offer page in Bryan's upsell pattern (converted from his
 * Adaptive upsell pages): wait bar, eyebrow, headline, image, short copy,
 * 10-item checklist, big price, Hotmart funnel widget (YES/NO buttons).
 * The widget code is the same on every funnel step; Hotmart renders the
 * buttons for the step configured in the funnel.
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
    <div className="min-h-screen bg-ink text-ink-foreground">
      <div className="bg-red-700 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white">
        Wait! Your order is not complete yet — do not close or refresh this page
      </div>

      <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
        <div className="flex justify-center">
          <BrandLogo />
        </div>

        <p className="mt-8 text-center text-sm font-bold uppercase tracking-widest text-red-500">{eyebrow}</p>

        <h1 className="mt-3 text-center text-3xl font-extrabold leading-tight sm:text-4xl">{headline}</h1>

        <img src={image} alt={imageAlt} className="mt-8 w-full rounded-2xl shadow-2xl" />

        <div className="mt-8 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ul className="mt-8 space-y-3">
          {checklist.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base sm:text-lg">
              <span aria-hidden className="mt-0.5 font-bold text-red-500">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-5xl font-extrabold">{price}</p>
        <p className="mt-2 text-center text-sm text-ink-muted">
          One-time payment · added to your class resources in 1 click
        </p>

        {/* Hotmart Sales Funnel widget: YES/NO decision buttons render here */}
        <div id="hotmart-sales-funnel" className="mt-8 min-h-[120px]" />
      </main>
    </div>
  );
}
