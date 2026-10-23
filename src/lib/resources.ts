import data from "@/data/resources.json";

type Base = { id: string; tier: "basic" | "premium"; name: string; description: string };
export type ChecklistResource = Base & { type: "checklist"; items: string[] };
export type PlannerField = { key: string; label: string; placeholder: string };
export type PlannerResource = Base & { type: "planner"; fields: PlannerField[] };
export type CardResource = Base & { type: "card"; image: string; steps: string[]; cues: string[]; mistakes: string[]; safety: string };

export type GridResource = Base & { type: "grid"; days: string[]; rows: string[] };
export type Resource = ChecklistResource | PlannerResource | CardResource | GridResource;

export const resources = data as Resource[];

export function getResource(id: string) {
  return resources.find((r) => r.id === id);
}
