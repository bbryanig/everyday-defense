import { allLessonRefs, activities, type Program } from "./content";
import type { MemberState } from "./member-store";

export function programProgress(p: Program, s: Pick<MemberState, "lessons">) {
  const ids = p.weeks.flatMap((w) => w.lessons.map((l) => l.id));
  const done = ids.filter((id) => s.lessons.includes(id)).length;
  return { done, total: ids.length, percent: ids.length ? Math.round((done / ids.length) * 100) : 0 };
}

export function weekProgress(p: Program, week: number, s: Pick<MemberState, "lessons" | "completed" | "challenges">, openIds: string[]) {
  const w = p.weeks.find((x) => x.week === week);
  const lessonIds = w?.lessons.map((l) => l.id) ?? [];
  const done = lessonIds.filter((id) => s.lessons.includes(id)).length + openIds.filter((id) => s.completed.includes(id)).length + (s.challenges.includes(`${p.id}:${week}`) ? 1 : 0);
  const total = lessonIds.length + openIds.length + 1;
  return { done, total, percent: Math.round((done / total) * 100) };
}

/**
 * Next lesson from real progress: the first unfinished lesson of the program the
 * member opened most recently, otherwise the first unfinished lesson overall.
 */
export function nextLesson(s: Pick<MemberState, "lessons" | "recent">) {
  const last = allLessonRefs.find((l) => l.id === s.recent[0]);
  const pending = allLessonRefs.filter((l) => !s.lessons.includes(l.id));
  return (last && pending.find((l) => l.program === last.program)) ?? pending[0] ?? null;
}

export function libraryProgress(s: Pick<MemberState, "completed">, premium: boolean) {
  const open = activities.filter((a) => premium || a.tier === "basic");
  return { done: open.filter((a) => s.completed.includes(a.id)).length, total: open.length };
}

export type ProgressLevel={id:string;name:string;color:string;description:string;skills:string[]};
export const progressLevels: ProgressLevel[]=[
 {id:"foundation",name:"Foundation",color:"#C1272D",description:"Stance, movement, voice and awareness.",skills:["Athletic stance","Verbal boundary","Safe distance","Awareness scan"]},
 {id:"striking",name:"Striking",color:"#0D1B23",description:"Palm heels, elbows, knees and kicks on pads.",skills:["Palm heel","Elbow","Knee strike","Groin kick"]},
 {id:"escapes",name:"Escapes",color:"#52646F",description:"Grab, choke and bear hug escapes.",skills:["Wrist release","Clothing grab escape","Choke defense","Bear hug escape"]},
 {id:"anti-bullying",name:"Anti-Bullying (Kids & Teens)",color:"#C1272D",description:"Confidence, voice and safe exits for kids and teens.",skills:["Stand tall, speak up","Set a boundary","Get help","Safe exit"]},
 {id:"scenarios",name:"Real Scenarios",color:"#0D1B23",description:"Robbery, parking lot and ground scenarios.",skills:["Bag grab escape","Parking lot awareness","Ground get-up","Scenario choices"]},
];
export type Student={id:string;name:string;ageGroup:string;level:string};
export type SkillMap=Record<string,Record<string,boolean>>;
