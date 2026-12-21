
import { programs } from "@/lib/content";
import { activities, categories } from "@/lib/activities";
import type { Access } from "./access.functions";
export type PlanBlock={label:string;activity:string;activityId?:string};
export type PlanSession={focus:string;blocks:PlanBlock[]};
export type Plan={id:string;name:string;tier:"basic"|"premium";level:string;weeks:number;minutes:number;description:string;sessions:PlanSession[];lineup?:boolean};
const programPlans: Plan[] = programs.map((p,i)=>({ id:p.id, name:`${p.name} — Class Plans`, tier:i===0?"premium":"basic", level:p.audience, weeks:p.weeks.length, minutes:60, description:p.description, lineup:i<2,
  sessions:p.weeks.flatMap(w=>w.lessons.map(l=>({ focus:`Week ${w.week}: ${w.title} — ${l.title}`, blocks:w.objectives.map(o=>({label:"Objective",activity:o})) }))) }));
const categoryPlans: Plan[] = categories.slice(0,11).map((c,i)=>{ const pool=activities.filter(a=>a.category===c); return { id:`plan-${i}`, name:`${c} Class Plan`, tier:i%3===0?"basic":"premium", level:"All levels", weeks:4, minutes:60,
  description:`Ready-to-use ${c.toLowerCase()} classes for adults, women, teens and kids${c.includes("Anti-Bullying")?", anti-bullying first":""}.`,
  sessions:[0,1,2,3].map(w=>({ focus:`Week ${w+1}: ${c}`, blocks:pool.slice(w*3,w*3+3).map(a=>({label:a.category,activity:a.name,activityId:a.id})) })) }; });
export const plans: Plan[] = [...programPlans, ...categoryPlans].slice(0,14);
export function getPlan(id:string){ return plans.find(p=>p.id===id); }
export function planVisible(_p:Plan,_a:Access|null){ return true; }
