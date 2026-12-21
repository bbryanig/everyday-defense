import { describe, expect, it } from "vitest";
import { entitlementFor, flagsFor, flagsForPurchases } from "@/lib/members.server";

describe("PRACTICAL SELF-DEFENSE product entitlement", () => {
  it("recognizes the Basic product by its approved product title", () => {
    expect(entitlementFor("PRACTICAL SELF-DEFENSE — Basic Plan", "new-basic-id")).toBe("basic");
  });

  it("recognizes the Premium product by its approved product title", () => {
    expect(entitlementFor("PRACTICAL SELF-DEFENSE — Premium Plan", "new-premium-id")).toBe("premium");
  });

  it("recognizes the complete collection as Premium", () => {
    expect(entitlementFor("PRACTICAL SELF-DEFENSE Complete Collection", "new-complete-id")).toBe("premium");
  });

  it("does not infer Premium from the public 300+ headline", () => {
    expect(entitlementFor("300+ Practical Self-Defense Drills, Techniques & Real-Life Safety Activities", "new-basic-id")).toBe("basic");
  });

  it("does not grant access for unrelated legacy combat-sports products", () => {
    expect(entitlementFor("Kids Kickboxing Basic Plan", "old-kickboxing-id")).toBeNull();
    expect(entitlementFor("Kids Muay Thai Premium", "old-muay-thai-id")).toBeNull();
  });
});

describe("approved purchase access", () => {
  it("Basic grants Basic but not Premium", () => {
    expect(flagsFor(["basic"])).toEqual({ has_basic: true, has_premium: false });
  });

  it("Premium grants both Basic and Premium access", () => {
    expect(flagsFor(["premium"])).toEqual({ has_basic: true, has_premium: true });
  });

  it("unknown entitlements grant no access", () => {
    expect(flagsFor(["unknown"])).toEqual({ has_basic: false, has_premium: false });
  });

  it.each(["refunded", "chargebacked", "canceled", "revoked", "pending"])("%s purchases grant no access", (status) => {
    expect(flagsForPurchases([{ entitlement: "premium", status }])).toEqual({ has_basic: false, has_premium: false });
  });

  it("a revoked Premium purchase does not override an approved Basic purchase", () => {
    expect(flagsForPurchases([
      { entitlement: "premium", status: "revoked" },
      { entitlement: "basic", status: "approved" },
    ])).toEqual({ has_basic: true, has_premium: false });
  });

  it("an approved Premium purchase remains active if an older Basic purchase is refunded", () => {
    expect(flagsForPurchases([
      { entitlement: "basic", status: "revoked" },
      { entitlement: "premium", status: "approved" },
    ])).toEqual({ has_basic: true, has_premium: true });
  });
});
