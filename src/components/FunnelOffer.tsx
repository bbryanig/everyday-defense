import { useEffect } from "react";

declare global {
  interface Window {
    checkoutElements?: { init: (n: string) => { mount: (s: string) => void } };
  }
}

const SRC = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";

function HotmartWidget() {
  useEffect(() => {
    const mount = () => {
      const el = document.getElementById("hotmart-sales-funnel");
      if (el) el.innerHTML = "";
      window.checkoutElements?.init("salesFunnel").mount("#hotmart-sales-funnel");
    };
    if (window.checkoutElements) return mount();
    let s = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!s) {
      s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      document.body.appendChild(s);
    }
    s.addEventListener("load", mount);
    return () => s?.removeEventListener("load", mount);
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
};

export function FunnelOffer({ o }: { o: Offer }) {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="bg-[#d61f26] px-4 py-3 text-center text-sm font-bold uppercase tracking-wide">
        Wait! Your order is not complete yet — do not close or refresh this page
      </div>
      <main className="mx-auto max-w-3xl px-5 py-10 text-center">
        <span className="inline-block rounded-full border border-[#d61f26] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#ff4b52]">
          {o.tag}
        </span>
        <h1 className="mt-5 text-3xl font-black uppercase leading-tight md:text-5xl">{o.title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-white/75 md:text-lg">{o.subtitle}</p>
        <img
          src={o.image}
          alt={o.title}
          width={600}
          height={600}
          className="mx-auto mt-8 w-full max-w-sm rounded-2xl shadow-2xl"
        />
        <ul className="mx-auto mt-8 max-w-xl space-y-3 text-left">
          {o.bullets.map((b) => (
            <li key={b} className="flex gap-3 rounded-xl bg-white/5 p-4">
              <span className="font-black text-[#ff4b52]">✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <p className="text-white/50 line-through">{o.oldPrice}</p>
          <p className="text-5xl font-black text-[#ffd400]">{o.price}</p>
          <p className="mt-1 text-sm text-white/60">One-time payment · added to your order in 1 click</p>
        </div>
        <div className="mx-auto mt-8 max-w-md rounded-2xl bg-white p-4 text-black">
          <HotmartWidget />
        </div>
        {o.note && <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">{o.note}</p>}
      </main>
    </div>
  );
}
