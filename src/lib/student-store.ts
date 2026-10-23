import type { Student } from "@/lib/progress";

export const STUDENTS_KEY = "kmt_students";
export const BADGES_KEY = "kmt_student_badges";

export type BadgeMap = Record<string, string[]>;

function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "") as T;
  } catch {
    return fallback;
  }
}

export const loadStudents = () => load<Student[]>(STUDENTS_KEY, []);
export const loadBadges = () => load<BadgeMap>(BADGES_KEY, {});
export const saveBadges = (m: BadgeMap) => localStorage.setItem(BADGES_KEY, JSON.stringify(m));

/** Give or remove a badge for one student. Pure helper. */
export function toggleBadgeFor(map: BadgeMap, studentId: string, badgeId: string): BadgeMap {
  const cur = map[studentId] ?? [];
  return { ...map, [studentId]: cur.includes(badgeId) ? cur.filter((b) => b !== badgeId) : [...cur, badgeId] };
}

export const countBadge = (map: BadgeMap, badgeId: string) =>
  Object.values(map).filter((l) => l.includes(badgeId)).length;
