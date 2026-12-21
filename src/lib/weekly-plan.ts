import { useCallback, useEffect, useState } from "react";
import { activities } from "@/lib/activities";

export const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export type WeekDay = (typeof WEEK_DAYS)[number];
export type WeekItem = { id: string; title: string; activityId?: string };
export type DayPlan = { rest: boolean; title: string; time: string; duration: number; notes: string; items: WeekItem[] };
export type WeeklyPlan = Record<WeekDay, DayPlan>;
export const emptyDay = (): DayPlan => ({ rest: false, title: "", time: "", duration: 45, notes: "", items: [] });
export const emptyWeek = (): WeeklyPlan => Object.fromEntries(WEEK_DAYS.map((day) => [day, emptyDay()])) as WeeklyPlan;
export const weeklyPlanKey = (account: string) => `ed_weekly_plan_v1:${account.trim().toLowerCase()}`;
const CHANGE = "ed-weekly-plan-changed";
export function weeklyPlanActivities(premium: boolean, search = "") {
  return activities.filter((activity) => (premium || activity.tier === "basic") && `${activity.name} ${activity.category}`.toLowerCase().includes(search.toLowerCase()));
}

export function normalizeWeek(value: unknown): WeeklyPlan {
  const week = emptyWeek();
  if (!value || typeof value !== "object") return week;
  for (const day of WEEK_DAYS) {
    const raw = (value as Partial<WeeklyPlan>)[day];
    if (!raw || typeof raw !== "object") continue;
    week[day] = {
      rest: typeof raw.rest === "boolean" ? raw.rest : false,
      title: typeof raw.title === "string" ? raw.title : "",
      time: typeof raw.time === "string" ? raw.time : "",
      duration: Number.isFinite(raw.duration) ? Math.max(1, Math.min(240, Math.round(raw.duration))) : 45,
      notes: typeof raw.notes === "string" ? raw.notes : "",
      items: Array.isArray(raw.items) ? raw.items.filter((item) => item && typeof item.id === "string" && typeof item.title === "string").map((item) => ({ id: item.id, title: item.title, ...(typeof item.activityId === "string" ? { activityId: item.activityId } : {}) })) : [],
    };
  }
  return week;
}

export function readWeeklyPlan(account: string): WeeklyPlan {
  try { return normalizeWeek(JSON.parse(localStorage.getItem(weeklyPlanKey(account)) ?? "null")); }
  catch { return emptyWeek(); }
}

export function saveWeeklyPlan(account: string, plan: WeeklyPlan): void {
  localStorage.setItem(weeklyPlanKey(account), JSON.stringify(normalizeWeek(plan)));
  window.dispatchEvent(new Event(CHANGE));
}

export function copyPlanDay(plan: WeeklyPlan, from: WeekDay, to: WeekDay): WeeklyPlan {
  return { ...plan, [to]: { ...plan[from], items: plan[from].items.map((item) => ({ ...item })) } };
}

export function movePlanItem(items: WeekItem[], index: number, offset: number): WeekItem[] {
  const next = [...items];
  const target = index + offset;
  if (target < 0 || target >= items.length) return next;
  const current = next[index];
  const other = next[target];
  if (!current || !other) return next;
  next[index] = other; next[target] = current;
  return next;
}

export function useWeeklyPlan(account: string) {
  const [plan, setPlan] = useState<WeeklyPlan>(emptyWeek);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const load = () => { setPlan(readWeeklyPlan(account)); setReady(true); };
    load();
    const onStorage = (event: StorageEvent) => { if (event.key === weeklyPlanKey(account) || event.key === null) load(); };
    window.addEventListener(CHANGE, load); window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener(CHANGE, load); window.removeEventListener("storage", onStorage); };
  }, [account]);
  const save = useCallback((next: WeeklyPlan) => {
    try { saveWeeklyPlan(account, next); setError(""); }
    catch { setError("Your changes could not be saved on this device. Check your browser storage settings and try again."); }
  }, [account]);
  return { plan, save, ready, error };
}