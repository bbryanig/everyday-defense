import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HotmartFunnelWidget } from "@/components/UpsellOffer";

const SRC = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
const scripts = () => [...document.querySelectorAll<HTMLScriptElement>(`script[src="${SRC}"]`)];
const fakeHotmart = () => {
  const mount = vi.fn((selector: string) => {
    document.querySelector(selector)?.appendChild(document.createElement("iframe"));
  });
  const init = vi.fn(() => ({ mount }));
  return { init, mount };
};

describe("Hotmart sales funnel widget", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    delete window.checkoutElements;
    scripts().forEach((s) => s.remove());
  });

  it("loads the Hotmart script once and mounts one sales funnel widget", () => {
    const { init, mount } = fakeHotmart();
    render(<HotmartFunnelWidget />);
    expect(scripts()).toHaveLength(1);
    window.checkoutElements = { init };
    act(() => { scripts()[0]?.onload?.(new Event("load")); });
    act(() => { scripts()[0]?.onload?.(new Event("load")); });
    expect(init).toHaveBeenCalledWith("salesFunnel");
    expect(mount).toHaveBeenCalledTimes(1);
    expect(mount).toHaveBeenCalledWith("#hotmart-sales-funnel");
    expect(document.querySelectorAll("#hotmart-sales-funnel iframe")).toHaveLength(1);
  });

  it("mounts immediately when the script is already available", () => {
    const { init, mount } = fakeHotmart();
    window.checkoutElements = { init };
    render(<HotmartFunnelWidget />);
    expect(mount).toHaveBeenCalledTimes(1);
    expect(scripts()).toHaveLength(0);
  });

  it("retries a failed download and then asks the buyer to refresh", () => {
    render(<HotmartFunnelWidget />);
    for (const wait of [1000, 2000]) {
      act(() => { scripts()[0]?.onerror?.(new Event("error")); });
      expect(screen.queryByRole("alert")).toBeNull();
      act(() => { vi.advanceTimersByTime(wait); });
      expect(scripts()).toHaveLength(1);
    }
    act(() => { scripts()[0]?.onerror?.(new Event("error")); });
    expect(screen.getByRole("alert").textContent).toContain("Refresh this page");
  });
});
