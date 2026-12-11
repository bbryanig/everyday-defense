import { describe, expect, it } from "vitest";
import { activities, type Activity } from "@/lib/activities";
import sources from "@/data/videos.json";
import { closestTechniqueVideo, distributeTechniqueVideos, rankTechniqueVideos, techniqueTags } from "@/lib/video-matching";

function fixture(name: string): Activity {
  const base = activities[0];
  if (!base) throw new Error("Missing activity fixture");
  return { ...base, id: name, name, objective: name, steps: [name], setup: "", equipment: [] };
}

describe("fixed technique matching", () => {
  it("distributes all 338 activities across existing videos without a dominant repeated source", () => {
    const matches = distributeTechniqueVideos(activities);
    const counts = new Map<string, number>();
    expect(matches.size).toBe(338);
    for (const activity of activities) {
      const match = matches.get(activity.id);
      expect(match).toBeDefined();
      if (!match) throw new Error(`Missing video: ${activity.id}`);
      expect(sources.some((source) => source.youtubeId === match.source.youtubeId)).toBe(true);
      const best = rankTechniqueVideos(activity)[0];
      if (best && best.score > 0) expect(match.score).toBeGreaterThanOrEqual(best.score * 0.5);
      counts.set(match.source.youtubeId, (counts.get(match.source.youtubeId) ?? 0) + 1);
    }
    expect(counts.size).toBeGreaterThan(55);
    expect(Math.max(...counts.values())).toBeLessThan(22);
    expect(distributeTechniqueVideos([...activities].reverse())).toEqual(matches);
  });
  it("recognizes push kick as front-kick technique", () => expect(techniqueTags("Push kick to the pad")).toContain("front"));
  it("matches front kick to a front-kick source", () => {
    expect(closestTechniqueVideo(fixture("Front kick"))?.source.category).toBe("Front Kicks");
  });
  it("matches roundhouse to a roundhouse source", () => {
    expect(closestTechniqueVideo(fixture("Roundhouse kick"))?.source.category).toBe("Roundhouse Kicks");
  });
  it("matches focus mitts to pad work", () => {
    expect(closestTechniqueVideo(fixture("Focus mitts pad holding"))?.source.category).toBe("Pad Work");
  });
  it("matches a punch-kick combination to a combo source", () => {
    expect(closestTechniqueVideo(fixture("Jab cross roundhouse combination"))?.source.category).toBe("Punch-Kick Combos");
  });
  it("is deterministic and returns only existing sources for all 338 activities", () => {
    const ids = new Set(sources.map((source) => source.youtubeId));
    for (const activity of activities) {
      const match = closestTechniqueVideo(activity);
      expect(ids.has(match?.source.youtubeId ?? "")).toBe(true);
      expect(match).toEqual(closestTechniqueVideo(activity));
    }
  });
  it("varies equally relevant sources between activity IDs", () => {
    const ids = Array.from({ length: 20 }, (_, index) => closestTechniqueVideo({ ...fixture("Front kick"), id: `front-${index}` })?.source.youtubeId);
    expect(new Set(ids).size).toBeGreaterThan(1);
  });
  it("does not invent a source when the pool is empty", () => {
    expect(closestTechniqueVideo(fixture("Front kick"), [])).toBeUndefined();
  });
});