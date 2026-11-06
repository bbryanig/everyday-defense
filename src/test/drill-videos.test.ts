import { describe, expect, it } from "vitest";
import { activities } from "@/lib/activities";
import { canWatchActivityVideo, drillVideos, relatedActivities, selectActivityVideo, videoCoverage, type DrillVideo } from "@/lib/drill-videos";

const example: DrillVideo = { videoId: "LXTguEsVWvs", title: "Front kick", channel: "Example", category: "Kicks", tier: "basic", sourceUrl: "https://www.youtube.com/watch?v=LXTguEsVWvs", relatedActivityId: "exact-drill" };

describe("activity demonstrations", () => {
  it("selects only the exact activity ID, never a category fallback", () => {
    expect(selectActivityVideo("other-drill", "Kicks", [example])).toBeUndefined();
    expect(selectActivityVideo("exact-drill", "Kicks", [example])).toBe(example);
  });
  it("rejects a mismatched category even for an exact ID", () => {
    expect(selectActivityVideo("exact-drill", "Defense", [example])).toBeUndefined();
  });
  it("Basic members can watch Basic demonstrations", () => {
    expect(canWatchActivityVideo(example, false)).toBe(true);
  });
  it("Basic members cannot watch Premium demonstrations", () => {
    expect(canWatchActivityVideo({ ...example, tier: "premium" }, false)).toBe(false);
  });
  it("Premium members can watch all demonstration tiers", () => {
    expect(canWatchActivityVideo(example, true)).toBe(true);
    expect(canWatchActivityVideo({ ...example, tier: "premium" }, true)).toBe(true);
  });
  it("returns three other activities in the same category", () => {
    const activity = activities[0];
    if (!activity) throw new Error("Missing fixture");
    const related = relatedActivities(activity);
    expect(related).toHaveLength(3);
    expect(related.every((other) => other.category === activity.category && other.id !== activity.id)).toBe(true);
  });
  it("keeps each registered demonstration unique and aligned with an existing activity tier", () => {
    expect(new Set(drillVideos.map((video) => video.videoId)).size).toBe(drillVideos.length);
    expect(new Set(drillVideos.map((video) => video.relatedActivityId)).size).toBe(drillVideos.length);
    for (const video of drillVideos) {
      const activity = activities.find((item) => item.id === video.relatedActivityId);
      expect(activity).toBeDefined();
      expect(video.category).toBe(activity?.category);
      expect(video.tier).toBe(activity?.tier);
      expect(video.videoId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(video.sourceUrl).toBe(`https://www.youtube.com/watch?v=${video.videoId}`);
    }
  });
  it("reports actual coverage rather than counting duplicate or nonexistent IDs", () => {
    const first = activities[0];
    if (!first) throw new Error("Missing fixture");
    const mapped = { ...example, relatedActivityId: first.id, category: first.category };
    expect(videoCoverage([mapped, mapped, example])).toEqual({ total: 338, mapped: 1, percentage: 100 / 338 });
  });
});