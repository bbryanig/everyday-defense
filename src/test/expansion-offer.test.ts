import { describe, expect, it } from "vitest";
import { EXPANSION_CHECKOUT, EXPANSION_PRICE, offerDue, secondsRemaining } from "@/lib/expansion-offer";

describe("member expansion offer", () => {
  const startedAt = 1_800_000_000_000;
  it("offers the requested USD 12.90 price", () => { expect(EXPANSION_PRICE).toBe(12.90); });
  it("uses the approved Hotmart subscription checkout", () => { expect(EXPANSION_CHECKOUT).toBe("https://pay.hotmart.com/B108207636X?off=hf0f86q7&checkoutMode=10"); });
  it("shows to a customer on their first visit", () => { expect(offerDue(null, startedAt)).toBe(true); });
  it("does not show automatically again before seven days", () => { expect(offerDue({ startedAt }, startedAt + 604_800_000 - 1)).toBe(false); });
  it("shows again after seven days", () => { expect(offerDue({ startedAt }, startedAt + 604_800_000)).toBe(true); });
  it("starts with exactly ten minutes", () => { expect(secondsRemaining({ startedAt }, startedAt)).toBe(600); });
  it("preserves the countdown when reopened or reloaded", () => { expect(secondsRemaining({ startedAt }, startedAt + 120_000)).toBe(480); });
  it("expires after ten minutes and never becomes negative", () => { expect(secondsRemaining({ startedAt }, startedAt + 600_000)).toBe(0); expect(secondsRemaining({ startedAt }, startedAt + 700_000)).toBe(0); });
});