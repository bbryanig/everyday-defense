import { activities, type Activity } from "@/lib/activities";

export const WARM_UP = "Warm-Ups, Stance & Footwork";
export const GAMES = "Awareness & Safety Games";
export const PRACTICE_LENGTHS = [45, 60, 75, 90] as const;

export type PracticeBlock = { label: string; activity: Activity };
export type PracticeOptions = { minutes: number; age: string; focus: string[]; premium: boolean; seed: number };

function pick(pool: Activity[], used: Set<string>, seed: number) {
  const free = pool.filter((a) => !used.has(a.id));
  if (!free.length) return undefined;
  const a = free[Math.abs(seed) % free.length]!;
  used.add(a.id);
  return a;
}

/**
 * Builds a class: one warm-up, skill blocks from the chosen focus categories, and a game finisher.
 * Basic members only ever receive Basic drills.
 */
export function buildPractice({ minutes, age, focus, premium, seed }: PracticeOptions): PracticeBlock[] {
  const allowed = activities.filter((a) => (premium || a.tier === "basic") && (!age || a.ageGroup === age || a.audience === age));
  const fallback = activities.filter((a) => premium || a.tier === "basic");
  const inCat = (c: string) => {
    const list = allowed.filter((a) => a.category === c);
    return list.length ? list : fallback.filter((a) => a.category === c);
  };
  const used = new Set<string>();
  const blocks: PracticeBlock[] = [];
  const warm = pick(inCat(WARM_UP), used, seed);
  if (warm) blocks.push({ label: "Warm-Up", activity: warm });
  const skills = focus.length ? focus : ["Strikes, Kicks & Knees", "Grab, Choke & Bear Hug Escapes", "Anti-Bullying for Kids & Teens"];
  const finisherMinutes = 10;
  let total = blocks.reduce((t, b) => t + b.activity.duration, 0);
  let i = 0;
  while (total < minutes - finisherMinutes && i < 12) {
    const cat = skills[i % skills.length]!;
    const a = pick(inCat(cat), used, seed + i * 7 + 3);
    i++;
    if (!a) continue;
    blocks.push({ label: `Skill Block ${blocks.length}`, activity: a });
    total += a.duration;
  }
  const game = pick(inCat(GAMES), used, seed + 11);
  if (game) blocks.push({ label: "Scenario Finisher", activity: game });
  return blocks;
}
