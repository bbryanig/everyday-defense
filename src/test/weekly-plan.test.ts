import { describe, expect, it } from "vitest";
import { dayIndex, defaultPlan } from "@/lib/weekly-plan";
import { countBadge, toggleBadgeFor } from "@/lib/student-store";

describe("weekly plan", () => {
  it("has 7 days with Mon-Fri active by default", () => {
    const p = defaultPlan();
    expect(p).toHaveLength(7);
    expect(p.filter((d) => d.active)).toHaveLength(5);
    expect(p[0]!.focus).toBe("Kicks Drills");
  });
  it("maps Sunday to the last day", () => {
    expect(dayIndex(0)).toBe(6);
    expect(dayIndex(1)).toBe(0);
  });
});

describe("badge toggle", () => {
  it("awards then removes a badge", () => {
    const a = toggleBadgeFor({}, "s1", "b1");
    expect(a["s1"]).toEqual(["b1"]);
    expect(countBadge(a, "b1")).toBe(1);
    expect(toggleBadgeFor(a, "s1", "b1")["s1"]).toEqual([]);
  });
});
