import { describe, expect, it } from "vitest";
import { entitlementFor, flagsFor, flagsForPurchases } from "@/lib/members.server";

describe("EVERYDAY DEFENSE product entitlement", () => {
  it("recognizes the Basic product by its Hotmart product ID", () => {
    expect(entitlementFor("170+ Interactive Self-Defense Drills & Class Activities", "9367405")).toBe("basic");
  });

  it("recognizes the Premium product by its Hotmart product ID", () => {
    expect(entitlementFor("360+ Interactive Self-Defense Drills & Class Activities", "9367481")).toBe("premium");
  });

  it("recognizes the complete bundles as Premium", () => {
    expect(entitlementFor("EXCLUSIVE OFFER", "9367949")).toBe("premium");
    expect(entitlementFor("GET EVERYTHING", "9367992")).toBe("premium");
  });

  it("does not grant access from the product name alone", () => {
    expect(entitlementFor("PRACTICAL SELF-DEFENSE — Premium Plan", "unknown-id")).toBeNull();
    expect(entitlementFor("300+ Self-Defense Drills", "unknown-id")).toBeNull();
  });

  it("does not let order bumps or upsells unlock the member area alone", () => {
    for (const id of ["9367558", "9367591", "9367663", "9367751", "9367822", "9367884", "9368069", "9368141"]) {
      expect(entitlementFor("Everyday Defense add-on", id)).toBeNull();
    }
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
