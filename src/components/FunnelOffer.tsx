import { useEffect } from "react";

declare global {
  interface Window {
    checkoutElements?: { init: (n: string) => { mount: (s: string) => void } };
  }
}

const SRC = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";

function HotmartWidget() {
  useEffect(() => {
    const el = document.getElementById("hotmart-sales-funnel");
    if (!el) return;
    // Reinstall the official widget, without retaining a previous page's script.
    document.querySelectorAll(`script[src="${SRC}"]`).forEach((script) => script.remove());
    el.replaceChildren();
    let disposed = false;
    const mount = () => {
      if (disposed || !el.isConnected) return;
      if (!window.checkoutElements) return;
      el.replaceChildren();
      window.checkoutElements.init("salesFunnel").mount("#hotmart-sales-funnel");
    };
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.addEventListener("load", mount);
    document.body.appendChild(s);
    return () => {
      disposed = true;
      s.removeEventListener("load", mount);
      s.remove();
      el.replaceChildren();
    };
  }, []);
  return <div id="hotmart-sales-funnel" className="min-h-[120px]" />;
}

export type Offer = {
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  bullets: string[];
  oldPrice: string;
  price: string;
  note?: string;
  warning?: string;
  intro?: string;
  discount?: string;
  seal?: string;
};

export function FunnelOffer({ o }: { o: Offer }) {
  return (
    <div className="min-h-[100dvh] overflow-x-hidden bg-funnel-background text-funnel-foreground antialiased">
      <link rel="preconnect" href="https://checkout.hotmart.com" />
      <link rel="preconnect" href="https://pay.hotmart.com" />
      <div className="bg-funnel-warning px-3 py-2.5 text-center text-[11px] font-bold uppercase leading-snug tracking-normal sm:text-sm">
        {o.warning ?? "Wait! Your order is not complete yet — do not close or refresh this page"}
      </div>
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:py-14">
        <div className="text-center lg:text-left">
          <span className="inline-block rounded-full border border-funnel-warning px-3 py-1 text-[10px] font-bold uppercase tracking-normal text-funnel-accent sm:text-xs">
            {o.tag}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:mt-6 lg:grid-cols-2 lg:gap-12">
          <div className="contents lg:block lg:min-w-0 lg:text-left">
            <h1 className="order-1 text-center text-[1.6rem] font-black uppercase leading-tight break-words sm:text-4xl lg:text-left lg:text-5xl">
              {o.title}
            </h1>
            <p className="order-3 mx-auto mt-5 max-w-xl text-center text-[15px] leading-relaxed text-funnel-foreground/75 sm:text-lg lg:mx-0 lg:text-left">
              {o.subtitle}
            </p>
            {o.intro && <p className="order-3 mx-auto mt-5 max-w-xl text-center text-[15px] leading-relaxed text-funnel-foreground/75 lg:mx-0 lg:text-left">{o.intro}</p>}
            {o.seal ? (
              <div className="order-4 mx-auto mt-6 max-w-xl text-left lg:mx-0">
                <p className="mb-3 text-base font-bold sm:text-lg">Your complete package includes:</p>
                <ul className="grid gap-2.5">
                  {o.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 rounded-xl bg-funnel-foreground/10 px-4 py-3.5 text-sm sm:text-[15px]">
                      <span className="shrink-0 font-black text-funnel-accent">✓</span>
                      <span className="min-w-0">{b.split(" – ")[0]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
            <ul className="order-4 mx-auto mt-6 grid max-w-xl gap-2 text-left sm:grid-cols-2 sm:gap-3 lg:mx-0">
              {o.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 rounded-lg bg-funnel-foreground/5 p-3 text-sm sm:text-[15px]">
                  <span className="shrink-0 font-black text-funnel-accent">✓</span>
                  <span className="min-w-0">{b}</span>
                </li>
              ))}
            </ul>
            )}
          </div>
          <div className="contents lg:sticky lg:top-6 lg:block lg:min-w-0">
            <img
              src={o.image}
              alt={o.title}
              width={600}
              height={600}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="order-2 mx-auto mt-5 aspect-square w-full max-w-[340px] rounded-lg object-cover sm:max-w-sm lg:mt-0 lg:max-w-none"
            />
            <div className="order-5 mt-6 text-center">
              {o.discount && (o.seal ? (
                <p className="mx-auto mb-4 inline-block -rotate-2 rounded-xl bg-funnel-price px-6 py-3 text-xl font-black uppercase text-funnel-background shadow-[0_0_30px_var(--funnel-price)] sm:text-2xl">{o.discount}</p>
              ) : <p className="mb-3 font-bold text-funnel-accent">{o.discount}</p>)}
              <div className="flex items-center justify-center gap-4 sm:gap-6">
                {o.seal && <img src={o.seal} alt="Special Offer" width={112} height={112} decoding="async" className="offer-seal aspect-square w-24 shrink-0 object-contain sm:w-28" />}
                <div className={o.seal ? "text-left" : ""}>
                  <p className="text-funnel-foreground/50 line-through">{o.oldPrice}</p>
                  <p className="text-4xl font-black text-funnel-price sm:text-5xl">{o.price}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-funnel-foreground/60 sm:text-sm">One-time payment · added to your order in 1 click</p>
            </div>
            <div className="order-6 mx-auto mt-5 w-full max-w-md rounded-lg bg-funnel-foreground p-3 text-funnel-background sm:p-4">
              <HotmartWidget />
            </div>
            {o.note && <p className="order-7 mx-auto mt-5 max-w-xl text-center text-sm text-funnel-foreground/60">{o.note}</p>}
          </div>
        </div>
      </main>
    </div>
  );
}
