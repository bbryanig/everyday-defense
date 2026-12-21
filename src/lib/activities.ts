
import { activities as metas, basicActivityDetails, collectionLabel } from "@/lib/content";
export type Activity = { id:string; category:string; tier:"basic"|"premium"; name:string; ageGroup:string; playersMin:number; playersMax:number; studentsMin:number; studentsMax:number; easier:string; harder:string; organization:string; image:string; level:string; goal:string; duration:number; equipment:string[]; objective:string; setup:string; steps:string[]; tips:string[]; variations:string[]; safety:string[]; audience:string; collection:string; summary:string; type:string };
export const CATEGORY_ORDER = ["Awareness & Prevention","Boundaries & Personal Space","Anti-Bullying for Kids & Teens","Safe Disengagement & Exits","Movement & Positioning","Real-Life Scenarios","Public Spaces & Travel Safety","Home & Family Safety","Digital & Social Safety","Emergency Preparedness","Finding Help & Support"];
function mapCategory(a:(typeof metas)[number]):string{
  // Honest mapping to the real 360 activities (awareness/safety content, no invented
  // technique drills). Word-boundary regexes on the title only, so "assistance"
  // can never be captured by a stance rule. Collections map 1:1 to their category.
  const t=a.title.toLowerCase();
  const byCollection: Record<string,string> = { home:"Home & Family Safety", public:"Public Spaces & Travel Safety", digital:"Digital & Social Safety", emergency:"Emergency Preparedness", scenarios:"Real-Life Scenarios" };
  if(byCollection[a.collection]) return byCollection[a.collection]!;
  if(a.collection==="kids" && /\b(boundar\w*|trusted|help|school|playground|comfort|tell|feelings|separated|lost|uncomfortable)\b|personal space|no words|safe choice/.test(t)) return "Anti-Bullying for Kids & Teens";
  if(/finding help|help-seeking|\bsupport\b|\bassistance\b|asking for help|staff support|trusted (contact|help|support)/.test(t)) return "Finding Help & Support";
  if(/disengag\w*|\bescape\b|exit-first|\bleaving\b|unwanted (attention|interaction|conversation)|\bpersistent\b|boundary (crossing|violation)/.test(t)) return "Safe Disengagement & Exits";
  if(/\b(movement|mobility|positioning|balance|distance|obstacle)\b|personal space/.test(t)) return "Movement & Positioning";
  if(/boundar\w*|clear no|firm no|assertive|voice rehearsal|de-escalation|\bcommunication\b/.test(t)) return "Boundaries & Personal Space";
  if(/\bscenario\b/.test(t)) return "Real-Life Scenarios";
  return "Awareness & Prevention";
}
export const activities: Activity[] = metas.map((a)=>{
  const d=basicActivityDetails[a.id];
  return { id:a.id, category:mapCategory(a), tier:a.tier, name:a.title,
    ageGroup:a.collection==="kids"?"6-12":a.audience, playersMin:2, playersMax:30, studentsMin:2, studentsMax:30,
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
