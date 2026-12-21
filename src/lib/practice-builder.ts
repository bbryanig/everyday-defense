import { activities, type Activity } from "@/lib/activities";

export const WARM_UP = "Warm-Ups & Conditioning";
export const GAMES = "Partner Drills & Pad Rounds";
export const PRACTICE_LENGTHS = [30, 45, 60] as const;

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
  if (warm) blocks.push({ label: "Warm-Up Opener", activity: warm });
  const skills = focus.length ? focus : ["Stance, Guard & Footwork", "Strikes: Palm Heels & Elbows", "Grab Releases & Wrist Escapes", "Anti-Bullying for Kids & Teens"];
  let total = blocks.reduce((t, b) => t + b.activity.duration, 0);
  if (total > minutes) { blocks.length = 0; total = 0; }
  let i = 0;
  while (total < minutes && i < 40) {
    const cat = skills[i % skills.length]!;
    const pool = inCat(cat).filter((a) => !used.has(a.id) && total + a.duration <= minutes);
    i++;
    if (!pool.length) continue;
    const a = pick(pool, used, seed + i * 7 + 3);
    if (!a) continue;
    blocks.push({ label: `Skill Block ${blocks.length}`, activity: a });
    total += a.duration;
  }
  const gamePool = inCat(GAMES).filter((a) => !used.has(a.id) && total + a.duration <= minutes);
  const game = pick(gamePool, used, seed + 11);
  if (game) blocks.push({ label: "Pad Round Finisher", activity: game });
  return blocks;
}
