import { activities } from "./activities";
import type { MemberState } from "./member-store";
export function libraryProgress(s: Pick<MemberState, "completed">, premium: boolean) {
  const open = activities.filter((a) => premium || a.tier === "basic");
  return { done: open.filter((a) => s.completed.includes(a.id)).length, total: open.length };
}
export type ProgressLevel={id:string;name:string;color:string;description:string;skills:string[]};
export const progressLevels: ProgressLevel[]=[
 {id:"foundation",name:"Foundation",color:"#C1272D",description:"Warm-ups, stance, guard and footwork.",skills:["Fighting stance","Guard recovery","Footwork angles","Verbal boundary"]},
 {id:"striking",name:"Striking",color:"#0D1B23",description:"Palm heels, elbows, knees and kicks on pads.",skills:["Palm heel","Elbow","Knee strike","Front and round kicks"]},
 {id:"escapes",name:"Escapes",color:"#52646F",description:"Grab, choke and bear hug escapes.",skills:["Wrist release","Clothing grab escape","Choke defense","Bear hug escape"]},
 {id:"ground",name:"Ground Defense",color:"#0D1B23",description:"Safe falls, guard, mount escapes and technical stand-ups.",skills:["Breakfall","Shrimp escape","Mount escape","Technical stand-up"]},
 {id:"anti-bullying",name:"Anti-Bullying (Kids & Teens)",color:"#C1272D",description:"Voice, break free, run to a safe adult and tell.",skills:["Stand tall, speak up","Break the grab","Run to safety","Tell a safe adult"]},
 {id:"scenarios",name:"Real Scenarios",color:"#0D1B23",description:"Robbery, street and home scenarios with safe exits.",skills:["Bag snatch release","Robbery compliance and exit","Parking lot escape","Ground get-up"]},
];
export type Student={id:string;name:string;ageGroup:string;level:string};
export type SkillMap=Record<string,Record<string,boolean>>;
