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
