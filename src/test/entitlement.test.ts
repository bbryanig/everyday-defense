import { describe, it, expect } from "vitest";
import { entitlementFor } from "@/lib/members.server";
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
import { flagsFor } from "@/lib/members.server";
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
});
