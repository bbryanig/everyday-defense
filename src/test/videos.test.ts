import { describe, expect, it } from "vitest";
import videos from "@/data/videos.json";

const cats = ["Front Kicks", "Roundhouse Kicks", "Punch-Kick Combos", "Pad Work"];

describe("drill videos", () => {
  it("has 25 videos per folder", () => { expect(videos.length).toBe(100); for (const c of cats) expect(videos.filter((v) => v.category === c).length).toBe(25); });
  it("every video has a valid YouTube id and bonus category", () => {
    for (const v of videos) {
      expect(v.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(cats).toContain(v.category);
    }
  });
  it("never repeats a video", () => expect(new Set(videos.map((v) => v.youtubeId)).size).toBe(videos.length));
});
