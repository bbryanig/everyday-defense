import { describe, expect, it } from "vitest";
import { classTemplates, TEMPLATE_PHASES } from "@/lib/class-templates";
import { resources } from "@/lib/resources";
import activities from "@/data/activities.json";

describe("practice plan templates", () => {
  it("has 45, 60 and 90 minute templates whose phases add up", () => {
    expect(classTemplates.map((t) => t.minutes)).toEqual([45, 60, 90]);
    for (const t of classTemplates) expect(t.phases.reduce((s, p) => s + p.minutes, 0)).toBe(t.minutes);
  });
  it("every template has the six phases in order", () => {
    for (const t of classTemplates) expect(t.phases.map((p) => p.name)).toEqual(TEMPLATE_PHASES);
  });
  it("only references existing basic activities", () => {
    const basic = new Set(activities.filter((a) => a.tier === "basic").map((a) => a.id));
    for (const t of classTemplates) for (const p of t.phases) for (const a of p.activities) expect(basic.has(a)).toBe(true);
  });
});

describe("technique cards", () => {
  it("has jab, cross, hook, front kick and roundhouse cards", () => {
    expect(resources.filter((r) => r.type === "card").map((r) => r.id)).toEqual(["card-jab", "card-cross", "card-hook", "card-front-kick", "card-roundhouse"]);
  });
});

describe("weekly training planner", () => {
  it("is a MON–SUN table with kickboxing-only training rows", () => {
    const g = resources.find((r) => r.id === "weekly-class-planner");
    expect(g?.type).toBe("grid");
    if (g?.type !== "grid") return;
    expect(g.days).toEqual(["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]);
    expect(g.rows).toEqual(["Technique", "Pad Work", "Conditioning", "Footwork", "Strength", "Mobility", "Notes"]);
  });
});
