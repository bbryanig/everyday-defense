import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { AccessContext } from "@/lib/access-context";
import { ExpansionOfferProvider, useExpansionOffer } from "@/components/member/ExpansionOffer";

describe("active expansion subscriber promotion suppression", () => {
  beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); });
  afterEach(() => vi.useRealTimers());
  it("does not start any offer on entry, weekly checks or manual reopening", () => {
    const wrapper = ({ children }: { children: ReactNode }) => <AccessContext.Provider value={{
      name: "Subscriber", email: "subscriber@example.com", basic: true, premium: false,
      progress: true, rewards: true, curriculum12: true, fasttrack4: true, customApp: true,
      monthlyUpdates: true,
    }}><ExpansionOfferProvider email="subscriber@example.com">{children}</ExpansionOfferProvider></AccessContext.Provider>;
    const hook = renderHook(() => useExpansionOffer(), { wrapper });
    act(() => vi.advanceTimersByTime(604_800_000));
    act(() => hook.result.current());
    expect(localStorage.getItem("kmt_expansion_offer_v1:subscriber@example.com")).toBeNull();
    hook.unmount();
  });
});