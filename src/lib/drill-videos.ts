import { activities, categories } from "@/lib/activities";
import { categoryImage } from "@/lib/category-covers";
import { videoForActivity, youtubeEmbedUrl } from "@/lib/activity-videos";
const folder=(id:string,title:string,category:string,summary:string,cues:string[])=>({id,title,sourceCategory:category,category,cover:categoryImage(category,1).src,summary,cues});
export const videoFolders = categories.map((c,i)=>folder(`cat-${i}`,c,c,`Watch & Apply step-by-step technique guides for ${c.toLowerCase()}, for instructors teaching adults, women, teens and kids.`,["Watch the guide, then apply it slowly with a partner.","Keep spacing clear, pads up and contact controlled.","Finish in guard, then exit to safety."]));
export type VideoFolder=(typeof videoFolders)[number];
export type DrillVideo={ videoId:string; youtubeId:string; embedUrl:string; title:string; activityName:string; channel:string; category:string; tier:"basic"|"premium"; sourceUrl:string; setup?:string; cues?:string[]; relatedActivityId?:string; duration:number; level:string };
// One real Watch & Apply video per technical activity (360 total, deduplicated across rebuild lotes).
export const drillVideos: DrillVideo[] = activities.flatMap(a=>{
  const v=videoForActivity(a.id);
  if(!v) return [];
  return [{ videoId:a.id, youtubeId:v.youtubeId, embedUrl:youtubeEmbedUrl(v.youtubeId), title:v.title, activityName:a.name, channel:"Watch & Apply", category:a.category, tier:a.tier, sourceUrl:v.url, setup:a.setup, cues:a.tips, relatedActivityId:a.id, duration:a.duration, level:a.level }];
});
export const basicVideos=drillVideos.filter(v=>v.tier==="basic");
export const videosInFolder=(f:VideoFolder)=>drillVideos.filter(v=>v.category===f.sourceCategory);
export function videoForDrill(activityId:string){ return drillVideos.find(v=>v.relatedActivityId===activityId); }
