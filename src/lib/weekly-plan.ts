export const WEEKLY_PLAN_KEY = "kmt_weekly_plan";

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const DEFAULT_FOCUS = ["Kicks", "Punches", "Combinations", "Footwork", "Pad Work", "", ""];

export type PlanItem = { activityId?: string; text?: string };
export type DayPlan = { active: boolean; focus: string; time: string; duration: string; notes: string; items: PlanItem[] };
export type WeeklyPlan = DayPlan[];

export function defaultPlan(): WeeklyPlan {
  return DAYS.map((_, i) => ({
    active: i < 5,
    focus: DEFAULT_FOCUS[i] ? `${DEFAULT_FOCUS[i]} Drills` : "",
    time: "",
    duration: i < 5 ? "60" : "",
    notes: "",
    items: [],
  }));
}

export function loadPlan(): WeeklyPlan {
  try {
    const p = JSON.parse(localStorage.getItem(WEEKLY_PLAN_KEY) ?? "") as WeeklyPlan;
    if (Array.isArray(p) && p.length === 7) return p;
  } catch {
    /* fall through */
  }
  return defaultPlan();
}

export const savePlan = (p: WeeklyPlan) => localStorage.setItem(WEEKLY_PLAN_KEY, JSON.stringify(p));

/** Index into DAYS (Mon=0) for a JS Date#getDay() value (Sun=0). */
export const dayIndex = (jsDay: number) => (jsDay + 6) % 7;
