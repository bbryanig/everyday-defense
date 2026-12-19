// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { FunnelOffer, type Offer } from "@/components/FunnelOffer";

const src = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
const offer: Offer = { tag: "Offer", title: "Test offer", subtitle: "Details", image: "test.png", bullets: [], oldPrice: "$20", price: "$10" };

afterEach(() => {
  cleanup();
  document.querySelectorAll(`script[src="${src}"]`).forEach((s) => s.remove());
  delete window.checkoutElements;
});

it("reinstalls one official script and mounts only after it loads", () => {
  const stale = document.createElement("script");
  stale.src = src;
  document.body.appendChild(stale);
  const mount = vi.fn();
  const init = vi.fn(() => ({ mount }));
  window.checkoutElements = { init };
  const view = render(<FunnelOffer o={offer} />);
  const scripts = document.querySelectorAll(`script[src="${src}"]`);
  expect(scripts).toHaveLength(1);
  expect(stale.isConnected).toBe(false);
  expect(init).not.toHaveBeenCalled();
  scripts[0]!.dispatchEvent(new Event("load"));
  expect(init).toHaveBeenCalledExactlyOnceWith("salesFunnel");
  expect(mount).toHaveBeenCalledExactlyOnceWith("#hotmart-sales-funnel");
  view.unmount();
  scripts[0]!.dispatchEvent(new Event("load"));
  expect(mount).toHaveBeenCalledTimes(1);
  expect(document.querySelectorAll(`script[src="${src}"]`)).toHaveLength(0);
});