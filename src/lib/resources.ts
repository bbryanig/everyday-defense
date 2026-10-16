import data from "@/data/resources.json";

export type ChecklistResource = {
  id: string;
  type: "checklist";
  tier: "basic" | "premium";
  name: string;
  description: string;
  items: string[];
};

export type PlannerField = { key: string; label: string; placeholder: string };
export type PlannerResource = {
  id: string;
  type: "planner";
  tier: "basic" | "premium";
  name: string;
  description: string;
  fields: PlannerField[];
};

export type Resource = ChecklistResource | PlannerResource;

export const resources = data as Resource[];

export function getResource(id: string) {
  return resources.find((r) => r.id === id);
}
