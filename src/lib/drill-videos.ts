import data from "@/data/drill-videos.json";
import { activities, type Activity } from "@/lib/activities";

export type DrillVideo = {
  videoId: string;
  title: string;
  channel: string;
  category: string;
  tier: "basic" | "premium";
  sourceUrl: string;
  relatedActivityId: string;
};

export const drillVideos: DrillVideo[] = data;

// Missing demonstrations stay hidden: category similarity is not an exact drill match.
export function selectActivityVideo(id: string, category: string, pool: readonly DrillVideo[] = drillVideos) {
  return pool.find((video) => video.relatedActivityId === id && video.category === category);
}

export function canWatchActivityVideo(video: DrillVideo, premium: boolean) {
  return video.tier === "basic" || premium;
}

export function relatedActivities(activity: Activity, pool: readonly Activity[] = activities) {
  return pool.filter((other) => other.category === activity.category && other.id !== activity.id).slice(0, 3);
}

export function videoCoverage(pool: readonly DrillVideo[] = drillVideos) {
  const mapped = activities.filter((activity) => selectActivityVideo(activity.id, activity.category, pool));
  return { total: activities.length, mapped: mapped.length, percentage: mapped.length / activities.length * 100 };
}