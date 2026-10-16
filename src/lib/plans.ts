import data from "@/data/plans.json";

export type PlanBlock = { label: string; activity: string };
export type PlanSession = { focus: string; blocks: PlanBlock[] };
export type Plan = {
  id: string;
  name: string;
  tier: "basic" | "premium" | "curriculum12" | "fasttrack4";
  level: string;
  weeks: number;
  minutes: number;
  description: string;
  sessions: PlanSession[];
};

export const plans = data as Plan[];

export function getPlan(id: string) {
  return plans.find((p) => p.id === id);
}

import type { Access } from "./access.functions";
/** Funnel programs only exist for buyers; premium plans show locked to basic buyers. */
export function planVisible(p: Plan, a: Access | null) {
  if (p.tier === "curriculum12") return !!a?.curriculum12;
  if (p.tier === "fasttrack4") return !!a?.fasttrack4;
  return true;
}
