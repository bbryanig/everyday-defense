
import { programs } from "@/lib/content";
import type { Access } from "./access.functions";
export type PlanBlock={label:string;activity:string;activityId?:string};
export type PlanSession={focus:string;blocks:PlanBlock[]};
export type Plan={id:string;name:string;tier:"basic"|"premium";level:string;weeks:number;minutes:number;description:string;sessions:PlanSession[]};
export const plans: Plan[] = programs.map(p=>({ id:p.id, name:`${p.name} — Class Plans`, tier:p.id==="adult"?"premium":"basic", level:p.audience, weeks:p.weeks.length, minutes:60, description:p.description,
  sessions:p.weeks.flatMap(w=>w.lessons.map(l=>({ focus:`Week ${w.week}: ${w.title} — ${l.title}`, blocks:w.objectives.map(o=>({label:"Objective",activity:o})) }))) }));
export function getPlan(id:string){ return plans.find(p=>p.id===id); }
export function planVisible(_p:Plan,_a:Access|null){ return true; }
