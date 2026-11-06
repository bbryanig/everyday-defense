import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import activities from "@/data/activities.json";
import videos from "@/data/videos.json";
import drills from "@/data/drill-videos.json";

describe("member video audit", () => {
  it("reports every missing activity link and both registries without inventing mappings", () => {
    execFileSync("python", ["scripts/audit-videos.py", "--output", "/tmp/member-video-audit-test.json"]);
    const report = JSON.parse(readFileSync("/tmp/member-video-audit-test.json", "utf8"));
    expect(report.summary.totalActivities).toBe(338);
    expect(report.summary.folderTarget).toBe(100);
    expect(report.summary.folderVideos).toBe(videos.length);
    expect(report.summary.mappedActivities).toBe(drills.length);
    expect(report.missingActivityLinks.map((row: { activityId: string }) => row.activityId)).toEqual(
      activities.filter((activity) => !drills.some((video: { relatedActivityId: string }) => video.relatedActivityId === activity.id)).map((activity) => activity.id),
    );
    expect(report.summary.duplicateFolderVideoIds).toEqual([]);
  });
});