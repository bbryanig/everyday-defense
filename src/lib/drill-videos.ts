import data from "@/data/drill-videos.json";
import { activities, type Activity } from "@/lib/activities";
import { closestTechniqueVideo } from "@/lib/video-matching";

export type DrillVideo = {
  videoId: string;
  title: string;
  channel: string;
  category: string;
  tier: "basic" | "premium";
  sourceUrl: string;
  relatedActivityId: string;
  matchKind?: string;
  matchedTechniques?: string[];
  matchScore?: number;
};

export const drillVideos: DrillVideo[] = data.map((video) => {
  if (video.tier !== "basic" && video.tier !== "premium") throw new Error("Invalid activity video tier");
  return { ...video, tier: video.tier };
});

// Prefer fixed activity links. A missing link is ranked by the actual activity,
// never by the first item in a category. Incompatible/unknown IDs stay hidden.
export function selectActivityVideo(id: string, category: string, pool: readonly DrillVideo[] = drillVideos) {
  const linked = pool.find((video) => video.relatedActivityId === id && video.category === category);
  if (linked) return linked;
  const activity = activities.find((item) => item.id === id && item.category === category);
  if (!activity) return undefined;
  const match = closestTechniqueVideo(activity);
  if (!match) return undefined;
  return {
    videoId: match.source.youtubeId, title: match.source.title, channel: "YouTube",
    category: activity.category, tier: activity.tier, sourceUrl: match.source.sourceUrl,
    relatedActivityId: activity.id, matchKind: match.matchKind,
    matchedTechniques: match.matchedTechniques, matchScore: match.score,
  } satisfies DrillVideo;
}

export function canWatchActivityVideo(video: DrillVideo, premium: boolean) {
  return video.tier === "basic" || premium;
}

export function relatedActivities(activity: Activity, pool: readonly Activity[] = activities) {
  return pool.filter((other) => other.category === activity.category && other.id !== activity.id).slice(0, 3);
}

export function videoCoverage(pool: readonly DrillVideo[] = drillVideos) {
  const mapped = activities.filter((activity) => pool.some((video) => video.relatedActivityId === activity.id && video.category === activity.category));
  return { total: activities.length, mapped: mapped.length, percentage: mapped.length / activities.length * 100 };
}