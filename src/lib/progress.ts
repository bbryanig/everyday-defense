import data from "@/data/progress.json";

export type ProgressLevel = {
  id: string;
  name: string;
  color: string;
  description: string;
  skills: string[];
};

export const progressLevels = (data as { levels: ProgressLevel[] }).levels;

export type Student = { id: string; name: string; ageGroup: string; level: string };
export type SkillMap = Record<string, Record<string, boolean>>; // studentId -> "levelId:skillIdx" -> done
