import data from "@/data/class-templates.json";

export type TemplatePhase = { name: string; minutes: number; goal: string; activities: string[]; cues: string[] };
export type ClassTemplate = { id: string; name: string; minutes: number; description: string; phases: TemplatePhase[] };

export const classTemplates = data as ClassTemplate[];
export const TEMPLATE_PHASES = ["Warm-Up", "Footwork", "Striking", "Pad Work", "Conditioning", "Cool-Down"];
export const getTemplate = (id: string) => classTemplates.find((t) => t.id === id);
