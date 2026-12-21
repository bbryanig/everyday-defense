
import { activities, categories } from "@/lib/activities";
import { categoryImage } from "@/lib/technique-image";
const folder=(id:string,title:string,category:string,summary:string,cues:string[])=>({id,title,sourceCategory:category,category,cover:categoryImage(category,1).src,summary,cues});
export const videoFolders = categories.map((c,i)=>folder(`cat-${i}`,c,c,`Watch & Apply step-by-step technique guides for ${c.toLowerCase()}, for instructors teaching adults, women, teens and kids.`,["Watch the guide, then apply it slowly with a partner.","Keep spacing clear and contact controlled.","Finish with a verbal boundary and safe exit."]));
export type VideoFolder=(typeof videoFolders)[number];
export type DrillVideo={ videoId:string; title:string; channel:string; category:string; tier:"basic"|"premium"; sourceUrl:string; setup?:string; cues?:string[]; relatedActivityId?:string; duration:number; level:string };
export const drillVideos: DrillVideo[] = activities.map(a=>({ videoId:a.id, title:`${a.name} — Watch & Apply`, channel:"Everyday Defense", category:a.category, tier:a.tier, sourceUrl:`/app/activity/${a.id}`, setup:a.setup, cues:a.tips, relatedActivityId:a.id, duration:a.duration, level:a.level }));
export const basicVideos=drillVideos.filter(v=>v.tier==="basic");
export const videosInFolder=(f:VideoFolder)=>drillVideos.filter(v=>v.category===f.sourceCategory);
