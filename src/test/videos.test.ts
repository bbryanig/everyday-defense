import { describe, expect, it } from "vitest";
import videos from "@/data/videos.json";

const cats = ["Front Kicks", "Roundhouse Kicks", "Punch-Kick Combos", "Pad Work"];

describe("drill videos", () => {
  it("keeps the existing 100 unique sources in their audited folders", () => {
    expect(videos.length).toBe(100);
    expect(videos.filter((v) => v.category === "Front Kicks")).toHaveLength(24);
    expect(videos.filter((v) => v.category === "Roundhouse Kicks")).toHaveLength(25);
    expect(videos.filter((v) => v.category === "Punch-Kick Combos")).toHaveLength(26);
    expect(videos.filter((v) => v.category === "Pad Work")).toHaveLength(25);
    expect(videos.find((v) => v.youtubeId === "9s7Mvi0Nhwc")?.category).toBe("Punch-Kick Combos");
  });
  it("every video has a valid YouTube id and bonus category", () => {
    for (const v of videos) {
      expect(v.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(cats).toContain(v.category);
      expect(v.sourceUrl).toBe(`https://www.youtube.com/watch?v=${v.youtubeId}`);
      expect(v.durationSeconds).toBeGreaterThan(0);
    }
  });
  it("never repeats a video", () => expect(new Set(videos.map((v) => v.youtubeId)).size).toBe(videos.length));
});
