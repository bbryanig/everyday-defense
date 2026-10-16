import { describe, expect, it } from "vitest";
import activities from "@/data/activities.json";
import images from "@/data/activity-images.json";
import plans from "@/data/plans.json";
import progress from "@/data/progress.json";
import resources from "@/data/resources.json";
import rewards from "@/data/rewards.json";
import { techniqueImage } from "@/lib/technique-image";

function visibleStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(visibleStrings);
  if (value && typeof value === "object") {
    return Object.entries(value)
      .filter(([key]) => key !== "id" && key !== "activity")
      .flatMap(([, item]) => visibleStrings(item));
  }
  return [];
}

describe("Kids Kickboxing content invariants", () => {
  it("preserves 338 distinct activities", () => {
    expect(activities).toHaveLength(338);
    expect(new Set(activities.map((activity) => activity.id)).size).toBe(338);
  });

  it("preserves Basic access to 170 activities and the complete Premium library of 338", () => {
    expect(activities.filter((activity) => activity.tier === "basic")).toHaveLength(170);
    expect(activities.filter((activity) => activity.tier === "basic" || activity.tier === "premium")).toHaveLength(338);
  });

  it("keeps a separate photograph for every activity", () => {
    const map: Record<string, string> = images;
    const photos = activities.map((activity) => map[activity.id]);
    expect(photos.every((photo) => typeof photo === "string" && photo.length > 0)).toBe(true);
    expect(new Set(photos).size).toBe(338);
  });

  it("resolves each activity to its assigned image through the shared card and detail resolver", () => {
    const map: Record<string, string> = images;
    for (const activity of activities) {
      expect(techniqueImage(activity).src).toBe(map[activity.id]);
    }
  });

  it("contains no other martial arts or forbidden striking techniques in visible product content", () => {
    const forbidden = /\b(?:muay\s*thai|mma|karate|taekwondo|judo|jiu[ -]?jitsu|nak\s*muay|thai\s*pads?|clinch(?:ing)?|elbow\s*(?:strike|attack)s?|knee\s*(?:strike|attack)s?|elbowing|kne(e|es)ing)\b/i;
    const content = visibleStrings([activities, plans, progress, resources, rewards]);
    expect(content.filter((text) => forbidden.test(text))).toEqual([]);
  });

  it("keeps the legacy activity keys used by saved progress", () => {
    expect(activities.some((activity) => activity.id === "the-elbow-earmuff-challenge")).toBe(true);
    expect(activities.some((activity) => activity.id === "sensei-says-muay-thai-edition")).toBe(true);
  });
});