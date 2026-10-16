import data from "@/data/activities.json";

export type Activity = {
  id: string;
  category: string;
  tier: "basic" | "premium";
  name: string;
  ageGroup: string;
  level: string;
  goal: string;
  duration: number;
  equipment: string[];
  objective: string;
  setup: string;
  steps: string[];
  tips: string[];
  variations: string[];
  safety: string[];
};

export const activities = data as Activity[];

export const categories = Array.from(new Set(activities.map((a) => a.category)));
export const ageGroups = ["4-6", "7-9", "10-13", "All Ages"];
export const levels = ["Beginner", "Intermediate", "Advanced"];
export const goals = Array.from(new Set(activities.map((a) => a.goal))).sort();
export const durations = [
  { id: "short", label: "Under 6 min", test: (d: number) => d < 6 },
  { id: "medium", label: "6–10 min", test: (d: number) => d >= 6 && d <= 10 },
  { id: "long", label: "Over 10 min", test: (d: number) => d > 10 },
];
export const NO_EQUIPMENT = "No equipment";
export function equipmentOf(a: Activity) {
  const list = a.equipment.filter((e) => !/^none$/i.test(e.trim()));
  return list.length ? list : [NO_EQUIPMENT];
}
export const equipmentOptions = Array.from(
  new Set(activities.flatMap((a) => equipmentOf(a).map((e) => e.replace(/\s*\(.*\)$/, "")))),
)
  .filter((e) => activities.filter((a) => equipmentOf(a).some((x) => x.startsWith(e))).length >= 3)
  .sort();

export function getActivity(id: string) {
  return activities.find((a) => a.id === id);
}
