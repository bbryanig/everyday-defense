import { readFileSync, writeFileSync } from "node:fs";
import { activities } from "../src/lib/activities";
import { distributeTechniqueVideos } from "../src/lib/video-matching";

const audit = JSON.parse(readFileSync("docs/member-video-audit.json", "utf8"));
const metadata = new Map<string, { channel?: string }>(audit.folderVideos.map((row: { youtubeId: string; metadata: { channel?: string } }) => [row.youtubeId, row.metadata]));
const assignments = distributeTechniqueVideos(activities);
const mappings = activities.map((activity) => {
  const match = assignments.get(activity.id);
  if (!match) throw new Error(`No available source for ${activity.id}`);
  return {
    videoId: match.source.youtubeId, title: match.source.title,
    channel: metadata.get(match.source.youtubeId)?.channel ?? "YouTube",
    category: activity.category, tier: activity.tier,
    sourceUrl: match.source.sourceUrl, relatedActivityId: activity.id,
    matchKind: match.matchKind, matchedTechniques: match.matchedTechniques,
    matchScore: match.score,
  };
});
writeFileSync("src/data/drill-videos.json", JSON.stringify(mappings, null, 2) + "\n");
console.log(JSON.stringify({ activities: activities.length, mapped: mappings.length, uniqueSources: new Set(mappings.map((row) => row.videoId)).size, foundationalReferences: mappings.filter((row) => row.matchKind === "foundation").length }));