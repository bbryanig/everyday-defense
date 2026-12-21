
import { activities as metas, basicActivityDetails, collectionLabel } from "@/lib/content";
export type Activity = { id:string; category:string; tier:"basic"|"premium"; name:string; ageGroup:string; playersMin:number; playersMax:number; easier:string; harder:string; organization:string; image:string; level:string; goal:string; duration:number; equipment:string[]; objective:string; setup:string; steps:string[]; tips:string[]; variations:string[]; safety:string[]; audience:string; collection:string; summary:string; type:string };
export const CATEGORY_ORDER = ["Warm-Ups & Movement","Stance & Footwork","Strikes","Kicks & Knees","Class Defense","Partner Drills","Anti-Bullying for Kids & Teens","Ground Defense & Real Scenarios","Awareness & Safety Games","Home & Family Safety","Emergency Preparedness"];
function mapCategory(a:(typeof metas)[number]):string{
  const t=`${a.title} ${a.category} ${a.type}`.toLowerCase();
  if(a.collection==="kids" && /bully|boundary|peer|school/.test(t)) return "Anti-Bullying for Kids & Teens";
  if(/stance|footwork|guard|fence/.test(t)) return CATEGORY_ORDER[1]!;
  if(/warm|movement|balance|agility/.test(t)) return CATEGORY_ORDER[0]!;
  if(/kick|knee/.test(t)) return CATEGORY_ORDER[3]!;
  if(/strike|palm|elbow|hammer|pad/.test(t)) return CATEGORY_ORDER[2]!;
  if(/partner|pad round|flow/.test(t)) return CATEGORY_ORDER[5]!;
  if(/grab|choke|bear hug|escape|release|headlock|hair/.test(t)) return CATEGORY_ORDER[4]!;
  if(/ground|fall|mount|stand-up|get up/.test(t)) return CATEGORY_ORDER[7]!;
  if(a.collection==="home") return CATEGORY_ORDER[9]!;
  if(a.collection==="public") return CATEGORY_ORDER[8]!;
  if(a.collection==="digital") return CATEGORY_ORDER[8]!;
  if(a.collection==="emergency") return CATEGORY_ORDER[10]!;
  if(a.collection==="scenarios") return CATEGORY_ORDER[7]!;
  if(a.collection==="kids") return CATEGORY_ORDER[6]!;
  return CATEGORY_ORDER[8]!;
}
export const activities: Activity[] = metas.map((a)=>{
  const d=basicActivityDetails[a.id];
  return { id:a.id, category:mapCategory(a), tier:a.tier, name:a.title,
    ageGroup:a.collection==="kids"?"6-12":a.audience, playersMin:2, playersMax:30,
    easier:"Slow the pace, shorten the distance and add a partner check before every rep.",
    harder:"Add speed, a second cue or a short scenario finish once technique is clean.",
    organization:collectionLabel(a.collection), image:"", level:a.level, goal:a.type,
    duration:a.duration, equipment:d?.materials?.length?d.materials:["No equipment"],
    objective:d?.objective??a.summary, setup:d?.preparation??a.summary,
    steps:d?.steps?.length?d.steps:[a.summary], tips:d?.application?[d.application]:["Keep every student moving with clear spacing."],
    variations:["Beginner: walk through slowly with a partner.","Advanced: add a scenario finish and a verbal boundary."],
    safety:d?.safety?[d.safety]:["Stop on any pain, keep contact controlled and supervise every pair."],
    audience:a.audience, collection:a.collection, summary:a.summary, type:a.type };
});
export const categories = CATEGORY_ORDER.filter(c=>activities.some(a=>a.category===c));
export const AGE_LABELS: Record<string,string> = { "6-12":"Kids ages 6–12", "Adults / Men":"Adults", "Women":"Women", "Kids ages 6–12":"Kids ages 6–12" };
export const ageGroups = Array.from(new Set(activities.map(a=>a.ageGroup)));
export const levels = ["Beginner","Intermediate","Advanced"];
export const goals = Array.from(new Set(activities.map(a=>a.goal))).sort();
export const durations=[{id:"short",label:"Under 6 min",test:(d:number)=>d<6},{id:"medium",label:"6–10 min",test:(d:number)=>d>=6&&d<=10},{id:"long",label:"Over 10 min",test:(d:number)=>d>10}];
export const NO_EQUIPMENT="No equipment";
export function equipmentOf(a:Activity){ const l=a.equipment.filter(e=>!/^none$/i.test(e.trim())); return l.length?l:[NO_EQUIPMENT]; }
export const equipmentOptions=Array.from(new Set(activities.flatMap(a=>equipmentOf(a).map(e=>e.replace(/\s*\(.*\)$/,""))))).filter(e=>activities.filter(a=>equipmentOf(a).some(x=>x.startsWith(e))).length>=3).sort();
export function getActivity(id:string){ return activities.find(a=>a.id===id); }
