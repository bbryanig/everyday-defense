import { activityData } from "@/lib/activities-data";
export type Activity = { id:string; category:string; tier:"basic"|"premium"; name:string; ageGroup:string; playersMin:number; playersMax:number; studentsMin:number; studentsMax:number; easier:string; harder:string; organization:string; image:string; level:string; goal:string; duration:number; equipment:string[]; objective:string; setup:string; steps:string[]; tips:string[]; variations:string[]; safety:string[]; audience:string; collection:string; summary:string; type:string };
export const CATEGORY_ORDER = ["Warm-Ups & Conditioning","Stance, Guard & Footwork","Strikes: Palm Heels & Elbows","Kicks & Knee Strikes","Grab Releases & Wrist Escapes","Choke Defenses","Bear Hugs & Body Locks","Ground Defense & Get-Ups","Partner Drills & Pad Rounds","MMA Combos, Clinch & Takedown Defense","Real Scenarios: Robbery, Street & Home","Anti-Bullying for Kids & Teens"];
export const CLASS_DEFENSE_CATEGORIES = ["Grab Releases & Wrist Escapes","Choke Defenses","Bear Hugs & Body Locks","Ground Defense & Get-Ups","Real Scenarios: Robbery, Street & Home","Anti-Bullying for Kids & Teens"];
export const activities: Activity[] = activityData.map((a)=>({ ...a, tier:a.tier as "basic"|"premium", equipment:[...a.equipment], steps:[...a.steps], tips:[...a.tips], variations:[...a.variations], safety:[...a.safety] }));
export const categories = CATEGORY_ORDER.filter(c=>activities.some(a=>a.category===c));
export const AGE_LABELS: Record<string,string> = { "Kids ages 6–12":"Kids ages 6–12", "Adults":"Adults", "Women":"Women", "Teens":"Teens", "All Ages":"All Ages", "Instructors":"Instructors" };
export const ageGroups = ["Adults","Women","Teens","Kids ages 6–12","All Ages","Instructors"].filter(g=>activities.some(a=>a.ageGroup===g));
export const levels = ["Beginner","Intermediate","Advanced"];
export const goals = Array.from(new Set(activities.map(a=>a.goal))).sort();
export const durations=[{id:"short",label:"Under 6 min",test:(d:number)=>d<6},{id:"medium",label:"6–10 min",test:(d:number)=>d>=6&&d<=10},{id:"long",label:"Over 10 min",test:(d:number)=>d>10}];
export const NO_EQUIPMENT="No equipment";
export function equipmentOf(a:Activity){ const l=a.equipment.filter(e=>!/^none$/i.test(e.trim())); return l.length?l:[NO_EQUIPMENT]; }
export const equipmentOptions=Array.from(new Set(activities.flatMap(a=>equipmentOf(a).map(e=>e.replace(/\s*\(.*\)$/,""))))).filter(e=>activities.filter(a=>equipmentOf(a).some(x=>x.startsWith(e))).length>=3).sort();
export function getActivity(id:string){ return activities.find(a=>a.id===id); }
