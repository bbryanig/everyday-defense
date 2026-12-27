import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HotmartFunnelWidget, readFunnelQuery } from "@/components/UpsellOffer";

const SRC = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
const QUERY = "?key=TEST%2BKEY&hfid=example&fsid=original&fsp=10&sck=original&xcod=original";
const scripts = () => [...document.querySelectorAll<HTMLScriptElement>(`script[src="${SRC}"]`)];
const frame = () => document.querySelector<HTMLIFrameElement>("#hotmart-sales-funnel iframe")!;
const fakeHotmart = () => {
  let callbacks: { onLoad: (data?: unknown) => void; onLoadDataError: (data?: unknown) => void };
  const listener = vi.fn();
  const mount = vi.fn((selector: string) => {
    const iframe = document.createElement("iframe");
    iframe.src = "https://pay.hotmart.com/funnel?undefined";
    document.querySelector(selector)?.appendChild(iframe);
  });
  const init = vi.fn((_kind: string, options: typeof callbacks) => {
    callbacks = options;
    window.addEventListener("message", listener);
    return { mount };
  });
  return { init, mount, listener, loaded: () => callbacks.onLoad(), failed: () => callbacks.onLoadDataError() };
};
const download = (sdk: ReturnType<typeof fakeHotmart>) => act(() => {
  window.checkoutElements = { init: sdk.init };
  scripts()[0]?.dispatchEvent(new Event("load"));
});

describe("Hotmart sales funnel widget", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.history.replaceState({}, "", `/upsell-1${QUERY}`);
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    delete window.checkoutElements;
    scripts().forEach((s) => s.remove());
    window.history.replaceState({}, "", "/");
  });

  it.each(["", "?", "?undefined", "?utm_source=facebook", "?key=undefined"])("does not fetch or auto-mount for direct visit %s", (query) => {
    window.history.replaceState({}, "", `/upsell-1${query}`);
    render(<HotmartFunnelWidget />);
    expect(scripts()).toHaveLength(0);
    expect(document.getElementById("hotmart-sales-funnel")).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("Hotmart post-purchase link");
    expect(document.querySelector('link[rel="preload"]')).toBeNull();
  });

  it("reads top query first, falls back locally for empty or invalid top queries and cross-origin access", () => {
    const host = { top: { location: { search: "?key=TOP" } }, location: { search: QUERY } };
    const read = (value: unknown) => readFunnelQuery(value as Pick<Window, "top" | "location">);
    expect(read(host)).toBe("?key=TOP");
    for (const search of ["", "?", "?undefined"]) expect(read({ ...host, top: { location: { search } } })).toBe(QUERY);
    expect(read({ location: host.location, get top() { throw new DOMException("Cross origin", "SecurityError"); } })).toBe(QUERY);
  });

  it("initializes once with callbacks and becomes ready only on official onLoad", () => {
    const sdk = fakeHotmart();
    render(<HotmartFunnelWidget />);
    expect(scripts()).toHaveLength(1);
    download(sdk);
    act(() => scripts()[0]?.dispatchEvent(new Event("load")));
    expect(sdk.init).toHaveBeenCalledWith("salesFunnel", { onLoad: expect.any(Function), onLoadDataError: expect.any(Function) });
    expect(sdk.mount).toHaveBeenCalledTimes(1);
    expect(sdk.mount).toHaveBeenCalledWith("#hotmart-sales-funnel");
    expect(screen.getByRole("status").textContent).toContain("Loading secure");
    act(() => sdk.loaded());
    expect(screen.getByRole("status").textContent).toBe("Secure offer buttons ready");
    act(() => vi.advanceTimersByTime(15_000));
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("marks iframe synchronously and restores exact original query after tracking mutations even after ready", async () => {
    const sdk = fakeHotmart();
    window.checkoutElements = { init: sdk.init };
    render(<HotmartFunnelWidget />);
    expect(frame().title).toBe("Hotmart secure sales funnel");
    expect(frame().classList.contains("hotmart-funnel-frame")).toBe(true);
    expect(frame().getAttribute("src")).toBe(`https://pay.hotmart.com/funnel${QUERY}`);
    act(() => sdk.loaded());
    await act(async () => { frame().src = "https://pay.hotmart.com/funnel?fsid=changed&fsp=999&sck=changed&xcod=changed"; });
    expect(frame().getAttribute("src")).toBe(`https://pay.hotmart.com/funnel${QUERY}`);
    expect(window.location.search).toBe(QUERY);
  });

  it("reuses a loaded SDK between pages, removes duplicate tags and cleans listener and container", () => {
    const sdk = fakeHotmart();
    for (let i = 0; i < 3; i++) { const tag = document.createElement("script"); tag.src = SRC; document.head.appendChild(tag); }
    window.checkoutElements = { init: sdk.init };
    const remove = vi.spyOn(window, "removeEventListener");
    const first = render(<HotmartFunnelWidget />);
    const container = document.getElementById("hotmart-sales-funnel")!;
    expect(scripts()).toHaveLength(1);
    first.unmount();
    expect(container.childElementCount).toBe(0);
    expect(remove).toHaveBeenCalledWith("message", sdk.listener, undefined);
    expect(vi.getTimerCount()).toBe(0);
    window.history.replaceState({}, "", "/upsell-2?key=NEXT");
    render(<HotmartFunnelWidget />);
    expect(sdk.mount).toHaveBeenCalledTimes(2);
    expect(scripts()).toHaveLength(1);
    expect(frame().getAttribute("src")).toBe("https://pay.hotmart.com/funnel?key=NEXT");
    remove.mockRestore();
  });

  it("reuses an in-flight tag instead of downloading twice", () => {
    const tag = document.createElement("script"); tag.src = SRC; document.head.appendChild(tag);
    render(<HotmartFunnelWidget />);
    expect(scripts()).toEqual([tag]);
    const sdk = fakeHotmart(); download(sdk);
    expect(sdk.mount).toHaveBeenCalledTimes(1);
  });

  it("removes failed downloads and retries with original query despite location changes", () => {
    render(<HotmartFunnelWidget />);
    const first = scripts()[0]!;
    act(() => first.dispatchEvent(new Event("error")));
    expect(screen.getByRole("alert").textContent).toContain("could not load");
    expect(scripts()).toHaveLength(0);
    window.history.replaceState({}, "", "/upsell-1?key=ALTERED");
    fireEvent.click(screen.getByRole("button", { name: "Try loading again" }));
    expect(scripts()).toHaveLength(1);
    const sdk = fakeHotmart(); download(sdk);
    expect(frame().getAttribute("src")).toBe(`https://pay.hotmart.com/funnel${QUERY}`);
    act(() => sdk.loaded());
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("handles official data errors and retries without downloading the loaded SDK", () => {
    const sdk = fakeHotmart(); window.checkoutElements = { init: sdk.init };
    render(<HotmartFunnelWidget />);
    act(() => sdk.failed());
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(document.querySelector("iframe")).toBeNull();
    act(() => sdk.loaded());
    expect(screen.queryByText("Secure offer buttons ready")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Try loading again" }));
    expect(sdk.mount).toHaveBeenCalledTimes(2);
    expect(scripts()).toHaveLength(0);
    act(() => sdk.loaded());
    expect(screen.getByRole("status").textContent).toBe("Secure offer buttons ready");
  });

  it("times out at exactly 15 seconds, not 14999ms, and removes failed script", () => {
    render(<HotmartFunnelWidget />);
    act(() => vi.advanceTimersByTime(14_999));
    expect(screen.queryByRole("alert")).toBeNull();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(scripts()).toHaveLength(0);
  });

  it("reports data errors arriving after the iframe readiness callback", () => {
    const sdk = fakeHotmart(); window.checkoutElements = { init: sdk.init };
    render(<HotmartFunnelWidget />);
    act(() => sdk.loaded());
    expect(screen.getByRole("status").textContent).toBe("Secure offer buttons ready");
    act(() => sdk.failed());
    expect(screen.getByRole("alert").textContent).toContain("could not load");
    expect(document.querySelector("iframe")).toBeNull();
  });

  it("cleans loading listeners and timers on unmount and ignores late callbacks", () => {
    const result = render(<HotmartFunnelWidget />);
    const tag = scripts()[0]!;
    const remove = vi.spyOn(tag, "removeEventListener");
    result.unmount();
    expect(remove).toHaveBeenCalledWith("load", expect.any(Function));
    expect(remove).toHaveBeenCalledWith("error", expect.any(Function));
    expect(vi.getTimerCount()).toBe(0);
    expect(scripts()).toHaveLength(0);
    const sdk = fakeHotmart();
    act(() => { window.checkoutElements = { init: sdk.init }; tag.dispatchEvent(new Event("load")); });
    expect(sdk.mount).not.toHaveBeenCalled();
  });
});
