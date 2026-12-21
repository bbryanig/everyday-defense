import { activities, categories } from "@/lib/activities";
import type { Access } from "./access.functions";
export type PlanBlock={label:string;activity:string;activityId?:string};
export type PlanSession={focus:string;blocks:PlanBlock[]};
export type Plan={id:string;name:string;tier:"basic"|"premium";level:string;weeks:number;minutes:number;description:string;sessions:PlanSession[];lineup?:boolean};
function sessionsFor(pool: typeof activities, label: string): PlanSession[] {
  return [0,1,2,3].map(w=>({ focus:`Week ${w+1}: ${label}`, blocks:pool.slice(w*3,w*3+3).map(a=>({label:a.category,activity:a.name,activityId:a.id})) }));
}
const adultPool = activities.filter(a=>["Adults","Women","All Ages","Instructors"].includes(a.ageGroup));
const kidsPool = activities.filter(a=>a.category==="Anti-Bullying for Kids & Teens" || ["Teens","Kids ages 6–12"].includes(a.ageGroup));
const programPlans: Plan[] = [
  { id:"adult", name:"Adult + Women Instructor Program — Class Plans", tier:"premium", level:"Adults & Women", weeks:4, minutes:60, lineup:true,
    description:"MMA, Krav Maga and self-defense classes for adults and women: stance, strikes, kicks, escapes, ground defense, pad rounds and real scenarios.",
    sessions:sessionsFor(adultPool,"Adult + Women Instructor Program") },
  { id:"kids", name:"Kids & Teens Anti-Bullying Program — Class Plans", tier:"basic", level:"Kids & Teens", weeks:4, minutes:45, lineup:true,
    description:"Age-appropriate anti-bullying and self-defense classes for kids and teens: voice, break free, run to a safe adult and tell, plus pad drills and safe escapes.",
    sessions:sessionsFor(kidsPool,"Kids & Teens Anti-Bullying Program") },
];
const categoryPlans: Plan[] = categories.map((c,i)=>{ const pool=activities.filter(a=>a.category===c); return { id:`plan-${i}`, name:`${c} Class Plan`, tier:i%3===0?"basic":"premium", level:"All levels", weeks:4, minutes:60,
  description:`Ready-to-use ${c.toLowerCase()} classes for instructors teaching adults, women, teens and kids${c.includes("Anti-Bullying")?", anti-bullying first":""}.`,
  sessions:sessionsFor(pool,c) }; });
export const plans: Plan[] = [...programPlans, ...categoryPlans];
export function getPlan(id:string){ return plans.find(p=>p.id===id); }
export function planVisible(_p:Plan,_a:Access|null){ return true; }
