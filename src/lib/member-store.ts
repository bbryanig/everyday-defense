import { useSyncExternalStore } from "react";

export const TOKEN_KEY = "psd_access_token";
const STATE_KEY = "psd_state_v1";
const EVENT = "psd-state";

export type MemberState = {
  favorites: string[];
  completed: string[]; // activity ids
  lessons: string[]; // completed lesson ids
  recent: string[]; // recently opened lesson ids, newest first
  challenges: string[]; // completed weekly challenges, "program:week"
  days: number[]; // completed days of the 30-Day Awareness Challenge
  quiz: Record<string, number>; // lesson id -> best score (0–3)
  checks: string[]; // ticked checklist items, "bonusId:section:index"
  notes: Record<string, string>; // worksheet fields and reflections
};
export type ListKey = "favorites" | "completed" | "lessons" | "challenges" | "checks";

const empty: MemberState = { favorites: [], completed: [], lessons: [], recent: [], challenges: [], days: [], quiz: {}, checks: [], notes: {} };
let cache: MemberState = empty;
let cacheRaw: string | null | undefined;

export function readState(): MemberState {
  let raw: string | null = null;
  try { raw = localStorage.getItem(STATE_KEY); } catch { /* storage unavailable */ }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try { cache = { ...empty, ...(raw ? (JSON.parse(raw) as Partial<MemberState>) : {}) }; } catch { cache = empty; }
  return cache;
}

export function writeState(next: MemberState) {
  localStorage.setItem(STATE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

const update = (fn: (s: MemberState) => MemberState) => writeState(fn(readState()));

export const memberActions = {
  toggle: (key: ListKey, id: string) => update((s) => ({ ...s, [key]: s[key].includes(id) ? s[key].filter((x) => x !== id) : [...s[key], id] })),
  add: (key: ListKey, id: string) => update((s) => (s[key].includes(id) ? s : { ...s, [key]: [...s[key], id] })),
  toggleDay: (day: number) => update((s) => ({ ...s, days: s.days.includes(day) ? s.days.filter((d) => d !== day) : [...s.days, day] })),
  pushRecent: (lessonId: string) => update((s) => ({ ...s, recent: [lessonId, ...s.recent.filter((x) => x !== lessonId)].slice(0, 8) })),
  /** Keeps the member's best score; a perfect score is what unlocks "knowledge check passed". */
  setQuiz: (lessonId: string, score: number) => update((s) => ({ ...s, quiz: { ...s.quiz, [lessonId]: Math.max(score, s.quiz[lessonId] ?? 0) } })),
  setNote: (key: string, value: string) => update((s) => ({ ...s, notes: { ...s.notes, [key]: value } })),
};

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
}

/** Per-device learning state (progress, favourites, worksheets). */
export function useMemberState() {
  return useSyncExternalStore(subscribe, readState, () => empty);
}
