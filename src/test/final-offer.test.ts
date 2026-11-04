import { describe, expect, it } from "vitest";
import { finalOfferPricing } from "../data/final-offer";

describe("Final complete bundle pricing", () => {
  it("offers the bundle for $14.90", () => {
    expect(finalOfferPricing.priceUsd).toBe(14.90);
  });
  it("uses the $299.00 reference price", () => {
    expect(finalOfferPricing.referencePriceUsd).toBe(299.00);
  });
  it("rounds the actual discount to the requested 95%", () => {
    expect(Math.round((1 - finalOfferPricing.priceUsd / finalOfferPricing.referencePriceUsd) * 100)).toBe(finalOfferPricing.discountPercent);
    expect(finalOfferPricing.discountPercent).toBe(95);
  });
});