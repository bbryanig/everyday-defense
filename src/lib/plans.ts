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

// 12-Week Curriculum: one full week per library category, in teaching order.
function curriculum12Sessions(): PlanSession[] {
  return categories.map((c, w) => {
    const pool = activities.filter((a) => a.category === c);
    const picks = [0, 7, 14, 21].flatMap((i) => {
      const activity = pool[i % pool.length];
      return activity ? [activity] : [];
    });
    return { focus: `Week ${w + 1}: ${c}`, blocks: picks.map((a) => ({ label: a.category, activity: a.name, activityId: a.id })) };
  });
}
// 4-Week Curriculum: fast-track through the core skills.
const FAST_TRACK: [string, string[]][] = [
  ["Stance, Guard & First Strikes", ["Stance, Guard & Footwork", "Strikes: Palm Heels & Elbows"]],
  ["Kicks, Knees & Grab Escapes", ["Kicks & Knee Strikes", "Grab Releases & Wrist Escapes"]],
  ["Choke, Bear Hug & Ground Defense", ["Choke Defenses", "Bear Hugs & Body Locks", "Ground Defense & Get-Ups"]],
  ["Pad Rounds, Real Scenarios & Anti-Bullying", ["Partner Drills & Pad Rounds", "Real Scenarios: Robbery, Street & Home", "Anti-Bullying for Kids & Teens"]],
];
function curriculum4Sessions(): PlanSession[] {
  return FAST_TRACK.map(([theme, cats], w) => ({
    focus: `Week ${w + 1}: ${theme}`,
    blocks: cats.flatMap((c) => activities.filter((a) => a.category === c).slice(0, 2)).slice(0, 4)
      .map((a) => ({ label: a.category, activity: a.name, activityId: a.id })),
  }));
}
const curriculumPlans: Plan[] = [
  { id: "curriculum-12-week", name: "12-Week Self-Defense Curriculum", tier: "premium", level: "All Audiences", weeks: 12, minutes: 60, lineup: true,
    description: "The complete 12-week curriculum for instructors: one full week per category, from warm-ups and stance through strikes, escapes, ground defense, pad rounds, real scenarios and anti-bullying for kids & teens.",
    sessions: curriculum12Sessions() },
  { id: "curriculum-4-week", name: "4-Week Fast-Track Curriculum", tier: "premium", level: "All Audiences", weeks: 4, minutes: 60, lineup: true,
    description: "The 4-week fast-track curriculum: stance and first strikes, kicks and grab escapes, choke and ground defense, then pad rounds, real scenarios and anti-bullying.",
    sessions: curriculum4Sessions() },
];
const categoryPlans: Plan[] = categories.map((c,i)=>{ const pool=activities.filter(a=>a.category===c); return { id:`plan-${i}`, name:`${c} Class Plan`, tier:i%3===0?"basic":"premium", level:"All levels", weeks:4, minutes:60,
  description:`Ready-to-use ${c.toLowerCase()} classes for instructors teaching adults, women, teens and kids${c.includes("Anti-Bullying")?", anti-bullying first":""}.`,
  sessions:sessionsFor(pool,c) }; });
export const plans: Plan[] = [...curriculumPlans, ...programPlans, ...categoryPlans];
export function getPlan(id:string){ return plans.find(p=>p.id===id); }
export function planVisible(_p:Plan,_a:Access|null){ return true; }
