import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

export const TOKEN_KEY = "psd_access_token";
const STATE_KEY = "psd_state_v1";
const EVENT = "psd-state";
export const MEMBER_STATE_EVENT = EVENT;

export type MemberState = {
  favorites: string[];
  completed: string[];
  lessons: string[];
  recent: string[];
  challenges: string[];
  days: number[];
  quiz: Record<string, number>;
  checks: string[];
  notes: Record<string, string>;
};
export type ListKey = "favorites" | "completed" | "lessons" | "challenges" | "checks";

export const emptyMemberState: MemberState = {
  favorites: [], completed: [], lessons: [], recent: [], challenges: [],
  days: [], quiz: {}, checks: [], notes: {},
};

let stateKey = `${STATE_KEY}:anonymous`;
let cache: MemberState = emptyMemberState;
let cacheRaw: string | null | undefined;
let cacheKey = stateKey;

/** Keep device-local cache partitioned by verified member id; never mix two buyers on a shared device. */
export function setMemberStateScope(memberId: string | null) {
  const nextKey = memberId ? `${STATE_KEY}:${memberId}` : `${STATE_KEY}:anonymous`;
  if (stateKey === nextKey) return;
  stateKey = nextKey;
  cacheKey = "";
  cacheRaw = undefined;
  cache = emptyMemberState;
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENT));
}

export function readState(): MemberState {
  let raw: string | null = null;
  try { raw = localStorage.getItem(stateKey); } catch { /* storage unavailable */ }
  if (stateKey === cacheKey && raw === cacheRaw) return cache;
  cacheKey = stateKey;
  cacheRaw = raw;
  try {
    const parsed = raw ? JSON.parse(raw) as Partial<MemberState> : {};
    cache = { ...emptyMemberState, ...parsed };
  } catch {
    cache = emptyMemberState;
  }
  return cache;
}

export function writeState(next: MemberState) {
  localStorage.setItem(stateKey, JSON.stringify(next));
  cacheKey = stateKey;
  cacheRaw = JSON.stringify(next);
  cache = next;
  window.dispatchEvent(new Event(EVENT));
}

export function mergeMemberStates(local: MemberState, remote: MemberState): MemberState {
  const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];
  const quiz: Record<string, number> = { ...remote.quiz };
  for (const [id, score] of Object.entries(local.quiz)) quiz[id] = Math.max(score, quiz[id] ?? 0);
  return {
    favorites: union(local.favorites, remote.favorites),
    completed: union(local.completed, remote.completed),
    lessons: union(local.lessons, remote.lessons),
    recent: union(local.recent, remote.recent).slice(0, 8),
    challenges: union(local.challenges, remote.challenges),
    days: [...new Set([...local.days, ...remote.days])].sort((a, b) => a - b),
    quiz,
    checks: union(local.checks, remote.checks),
    notes: { ...remote.notes, ...local.notes },
  };
}

const update = (fn: (s: MemberState) => MemberState) => writeState(fn(readState()));

export const memberActions = {
  toggle: (key: ListKey, id: string) => update((s) => ({ ...s, [key]: s[key].includes(id) ? s[key].filter((x) => x !== id) : [...s[key], id] })),
  add: (key: ListKey, id: string) => update((s) => (s[key].includes(id) ? s : { ...s, [key]: [...s[key], id] })),
  toggleDay: (day: number) => update((s) => ({ ...s, days: s.days.includes(day) ? s.days.filter((d) => d !== day) : [...s.days, day] })),
  pushRecent: (lessonId: string) => update((s) => ({ ...s, recent: [lessonId, ...s.recent.filter((x) => x !== lessonId)].slice(0, 8) })),
  setQuiz: (lessonId: string, score: number) => update((s) => ({ ...s, quiz: { ...s.quiz, [lessonId]: Math.max(score, s.quiz[lessonId] ?? 0) } })),
  setNote: (key: string, value: string) => update((s) => ({ ...s, notes: { ...s.notes, [key]: value } })),
};

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
}

/** The server is the cross-device source of truth; this scoped store is the offline cache. */
export function useMemberState() {
  return useSyncExternalStore(subscribe, readState, () => emptyMemberState);
}

/** Model-structure list hook (favorites/completed/recent) backed by member state. */
export function useStoredList(name: "favorites" | "completed" | "recent") {
  const [, force] = useState(0);
  useEffect(() => { const on = () => force((n) => n + 1); window.addEventListener(EVENT, on); return () => window.removeEventListener(EVENT, on); }, []);
  const list = readState()[name];
  const toggle = useCallback((id: string) => memberActions.toggle(name === "recent" ? "favorites" : name, id), [name]);
  const pushRecent = useCallback((id: string) => memberActions.pushRecent(id), []);
  return { list, has: (id: string) => list.includes(id), toggle, pushRecent };
}
export function useMemberState() {
  return useSyncExternalStore((cb) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb); }, readState, () => emptyMemberState);
}
