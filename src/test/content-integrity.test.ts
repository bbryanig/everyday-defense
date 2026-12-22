import { describe, expect, it } from "vitest";
import activities from "@/data/activities-index.json";
import activityImages from "@/data/activity-images.json";
import programs from "@/data/programs.json";
import lessons from "@/data/lessons.json";
import basicDetails from "@/data/activity-details-basic.json";
import premiumDetails from "@/data/premium/activity-details.json";
import bonuses from "@/data/premium/bonuses.json";

describe("PRACTICAL SELF-DEFENSE content integrity", () => {
  it("keeps all eight collections equally populated", () => {
    const counts = new Map<string, number>();
    for (const activity of activities) counts.set(activity.collection, (counts.get(activity.collection) ?? 0) + 1);
    expect([...counts.values()]).toEqual([45, 45, 45, 45, 45, 45, 45, 45]);
    expect(counts.size).toBe(8);
  });

  it("allocates the same number of activities to each audience", () => {
    const counts = new Map<string, number>();
    for (const activity of activities) counts.set(activity.audience, (counts.get(activity.audience) ?? 0) + 1);
    expect(counts.get("Adults / Men")).toBe(120);
    expect(counts.get("Women")).toBe(120);
    expect(counts.get("Kids ages 6–12")).toBe(120);
    expect(counts.size).toBe(3);
  });

  it("keeps Basic and Premium access balanced by audience", () => {
    const basic = activities.filter((a) => a.tier === "basic");
    const premium = activities.filter((a) => a.tier === "premium");
    expect(basic).toHaveLength(240);
    expect(premium).toHaveLength(120);
    for (const audience of ["Adults / Men", "Women", "Kids ages 6–12"]) {
      expect(basic.filter((a) => a.audience === audience)).toHaveLength(80);
      expect(premium.filter((a) => a.audience === audience)).toHaveLength(40);
    }
  });

  it("has three separate curricula with 18 weeks and 54 lessons", () => {
    expect(programs.map((p) => p.id)).toEqual(["adult", "women", "kids"]);
    expect(programs.map((p) => p.weeks.length)).toEqual([8, 4, 6]);
    expect(programs.every((p) => p.weeks.every((w) => w.lessons.length === 3))).toBe(true);
    expect(lessons).toHaveLength(54);
  });

  it("has unique IDs and a production-image record for every activity", () => {
    const ids = activities.map((a) => a.id);
    expect(new Set(ids).size).toBe(360);
    expect(new Set(activities.map((a) => a.title)).size).toBe(360);
    expect(Object.keys(activityImages)).toHaveLength(360);
    for (const id of ids) {
      const image = Object.entries(activityImages).find(([key]) => key === id)?.[1];
      expect(image).toBeDefined();
      expect(image?.url).toBeNull();
    }
  });

  it("has a complete detail record for every Basic and Premium activity", () => {
    expect(Object.keys(basicDetails)).toHaveLength(240);
    expect(Object.keys(premiumDetails)).toHaveLength(120);
    expect(activities.filter((a) => a.tier === "basic").every((a) => Object.hasOwn(basicDetails, a.id))).toBe(true);
    expect(activities.filter((a) => a.tier === "premium").every((a) => Object.hasOwn(premiumDetails, a.id))).toBe(true);
    expect(lessons.every((lesson) => lesson.explanation.length >= 3 && lesson.quiz.length === 3)).toBe(true);
    expect(lessons.every((lesson) => lesson.videoStatus === "not-produced")).toBe(true);
    expect(bonuses).toHaveLength(3);
  });
});
