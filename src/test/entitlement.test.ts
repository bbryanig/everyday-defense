import { describe, it, expect } from "vitest";
import { entitlementFor, monthlyUpdatesForPurchases } from "@/lib/members.server";
describe("entitlementFor", () => {
  it("special offer A107983920C unlocks everything", () => {
    expect(entitlementFor("Kids Kickboxing Special", "7983920", '{"p":{"ucode":"x"},"o":{"code":"A107983920C"}}')).toBe("bundle");
  });
  it("All-in-One name unlocks everything", () => {
    expect(entitlementFor("All-in-One Kids Kickboxing Bundle", "1")).toBe("bundle");
  });
  it("basic stays basic", () => {
    expect(entitlementFor("Kids Kickboxing Basic Plan", "2")).toBe("basic");
  });
});
describe("funnel products", () => {
  it("upsell 1 -> 12-week curriculum", () => {
    expect(entitlementFor("12-Week Kids Kickboxing Mastery Curriculum & Coaching Roadmap", "9")).toBe("curriculum12");
  });
  it("downsell -> 4-week fast-track", () => {
    expect(entitlementFor("4-Week Kids Kickboxing Fast-Track", "9")).toBe("fasttrack4");
  });
  it("upsell 2 -> custom app", () => {
    expect(entitlementFor("Custom Branded App Activation", "9")).toBe("customapp");
  });
});
import { flagsFor, flagsForPurchases } from "@/lib/members.server";
import { plans, planVisible } from "@/lib/plans";
describe("flagsFor", () => {
  it("premium unlocks everything", () => {
    expect(Object.values(flagsFor(["premium"])).every(Boolean)).toBe(true);
  });
  it("bundle unlocks everything", () => {
    expect(Object.values(flagsFor(["bundle"])).every(Boolean)).toBe(true);
  });
  it("basic unlocks every extra area but not premium activities", () => {
    const f = flagsFor(["basic"]);
    expect(f.has_basic).toBe(true);
    expect(f.has_premium).toBe(false);
    expect(f.has_progress && f.has_rewards && f.has_curriculum12 && f.has_fasttrack4 && f.has_custom_app).toBe(true);
  });
  it("refunded (no approved) unlocks nothing", () => {
    expect(Object.values(flagsFor([])).some(Boolean)).toBe(false);
  });
  it.each(["progress", "rewards", "curriculum12", "fasttrack4", "customapp"])("approved %s unlocks every bonus without premium activities", (entitlement) => {
    expect(flagsForPurchases([{ entitlement, status: "approved" }])).toEqual({
      has_basic: true, has_premium: false, has_progress: true, has_rewards: true,
      has_curriculum12: true, has_fasttrack4: true, has_custom_app: true,
    });
  });
  it.each(["refunded", "chargebacked", "canceled", "revoked", "pending"])("%s purchase grants no access", (status) => {
    expect(Object.values(flagsForPurchases([{ entitlement: "premium", status }])).some(Boolean)).toBe(false);
  });
  it("refunding premium preserves approved Basic and all bonuses", () => {
    expect(flagsForPurchases([{ entitlement: "premium", status: "revoked" }, { entitlement: "basic", status: "approved" }])).toEqual(flagsFor(["basic"]));
  });
  it("refunding Basic does not downgrade an active Premium purchase", () => {
    expect(flagsForPurchases([{ entitlement: "basic", status: "revoked" }, { entitlement: "premium", status: "approved" }])).toEqual(flagsFor(["premium"]));
  });
  it("unknown entitlements grant nothing", () => {
    expect(Object.values(flagsFor(["unknown"])).some(Boolean)).toBe(false);
  });
  it("Basic checkout stays Basic even with marketing wording", () => {
    expect(entitlementFor("Complete Kids Kickboxing", "Q108064137U")).toBe("basic");
  });
  it("Premium checkout grants Premium even with generic wording", () => {
    expect(entitlementFor("Kids Kickboxing", "I108064159Q")).toBe("premium");
  });
  it("Basic customers can open every class plan, including both curricula", () => {
    const access = { name: null, email: "test@example.com", basic: true, premium: false, progress: true, rewards: true, curriculum12: true, fasttrack4: true, customApp: true, monthlyUpdates: false };
    expect(plans.filter((p) => p.tier === "curriculum12" || p.tier === "fasttrack4").map((p) => p.weeks).sort((a, b) => a - b)).toEqual([4, 12]);
    expect(plans.every((p) => planVisible(p, access))).toBe(true);
  });
  it("no customer access exposes no class plans", () => {
    expect(plans.some((p) => planVisible(p, null))).toBe(false);
  });
});
describe("monthly expansion subscriptions", () => {
  it("recognizes the approved checkout code", () => {
    expect(entitlementFor("Generic product", "B108207636X")).toBe("expansion");
  });
  it("recognizes the Hotmart product title with a numeric ID", () => {
    expect(entitlementFor("THE ULTIMATE DRILLS &amp; LESSON PLANS EXPANSION", "123456")).toBe("expansion");
  });
  it("approved expansion enables monthly updates", () => {
    expect(monthlyUpdatesForPurchases([{ entitlement: "expansion", status: "approved" }])).toBe(true);
  });
  it("existing expansion purchases are recognized without cached member flags", () => {
    expect(monthlyUpdatesForPurchases([{ entitlement: "basic", status: "approved", product_name: "THE ULTIMATE DRILLS & LESSON PLANS EXPANSION" }])).toBe(true);
  });
  it("Premium alone does not enable the expansion", () => {
    expect(monthlyUpdatesForPurchases([{ entitlement: "premium", status: "approved" }])).toBe(false);
  });
  it.each(["pending", "revoked", "refunded", "canceled", "chargebacked"])("%s expansion is not active", (status) => {
    expect(monthlyUpdatesForPurchases([{ entitlement: "expansion", status }])).toBe(false);
  });
  it("expansion does not upgrade Basic to Premium", () => {
    expect(flagsFor(["basic", "expansion"]).has_premium).toBe(false);
  });
});
