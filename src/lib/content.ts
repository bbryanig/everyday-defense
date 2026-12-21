import indexData from "@/data/activities-index.json";
import basicDetails from "@/data/activity-details-basic.json";
import programsData from "@/data/programs.json";
import activityImagesData from "@/data/activity-images.json";

export type Tier = "basic" | "premium";
export type CollectionId = "adult" | "women" | "kids" | "home" | "public" | "digital" | "emergency" | "scenarios";
export type ProgramId = "adult" | "women" | "kids";

export type ActivityMeta = {
  id: string;
  title: string;
  summary: string;
  audience: string;
  collection: CollectionId;
  week: number | null;
  category: string;
  type: string;
  level: string;
  duration: number;
  lessonId: string;
  tier: Tier;
  status: "ready" | "instructor-review-pending";
};
export type ScenarioChoice = { text: string; safest: boolean; feedback: string };
export type ActivityDetail = {
  objective: string;
  materials: string[];
  preparation: string;
  steps: string[];
  application: string;
  safety: string;
  completion: string;
  scenario?: { situation: string; choices: ScenarioChoice[] };
};
export type DetailMap = Record<string, ActivityDetail>;

export type WeekInfo = {
  week: number;
  title: string;
  objectives: string[];
  challenge: { title: string; description: string; steps: string[] };
  lessons: { id: string; number: number; title: string }[];
};
export type Program = {
  id: ProgramId;
  name: string;
  audience: string;
  tagline: string;
  description: string;
  objectives: string[];
  weeks: WeekInfo[];
};

export type BonusSection = {
  title: string;
  intro: string;
  type: "checklist" | "fields";
  items?: string[];
  fields?: { key: string; label: string; placeholder: string }[];
};
export type ChallengeDay = { day: number; title: string; objective: string; instruction: string; reflection: string };
export type Bonus = { id: string; name: string; description: string; sections?: BonusSection[]; days?: ChallengeDay[] };

export const activities = indexData as ActivityMeta[];
export const basicActivityDetails = basicDetails as DetailMap;
export const programs = programsData as Program[];
export const activityImages = activityImagesData as Record<string, { fileName: string; url: string | null; status: string }>;

export const collections: { id: CollectionId; label: string; kind: "program" | "library"; description: string }[] = [
  { id: "adult", label: "Adult Personal Safety", kind: "program", description: "Eight weeks of awareness, boundaries, positioning and emergency preparation." },
  { id: "women", label: "Women's Personal Safety", kind: "program", description: "Four weeks on awareness, boundaries, everyday situations and safe disengagement." },
  { id: "kids", label: "Kids' Personal Safety", kind: "program", description: "Six weeks of age-appropriate safety learning for ages 6–12 with a parent or guardian." },
  { id: "home", label: "Home & Family Safety", kind: "library", description: "Household habits, visitors, family communication and meeting points." },
  { id: "public", label: "Public Spaces & Travel Safety", kind: "library", description: "Walking, transit, crowds, journeys and trusted-contact routines." },
  { id: "digital", label: "Digital & Social Safety", kind: "library", description: "Privacy, location sharing, online interactions and social pressure." },
  { id: "emergency", label: "Emergency Preparedness", kind: "library", description: "Contacts, plans, essential information and getting professional help." },
  { id: "scenarios", label: "Real-Life Safety Scenarios", kind: "library", description: "Fictional situations with choices, the safest response and why." },
];
export const collectionLabel = (id: string) => collections.find((c) => c.id === id)?.label ?? id;

const uniq = (values: string[]) => Array.from(new Set(values)).sort();
export const categories = uniq(activities.map((a) => a.category));
export const types = uniq(activities.map((a) => a.type));
export const audiences = uniq(activities.map((a) => a.audience));
export const levels = ["Beginner", "Intermediate", "Advanced", "Ages 6–8", "Ages 9–12", "Ages 6–12"].filter((l) => activities.some((a) => a.level === l));

export const getActivityMeta = (id: string) => activities.find((a) => a.id === id);
export const getProgram = (id: string) => programs.find((p) => p.id === id);
export const allLessonRefs = programs.flatMap((p) => p.weeks.flatMap((w) => w.lessons.map((l) => ({ ...l, program: p.id, programName: p.name, week: w.week, weekTitle: w.title }))));
export const getLessonRef = (id: string) => allLessonRefs.find((l) => l.id === id);
export const weekActivities = (program: string, week: number) => activities.filter((a) => a.collection === program && a.week === week);
export const lessonActivities = (lessonId: string) => activities.filter((a) => a.lessonId === lessonId && (a.collection === "adult" || a.collection === "women" || a.collection === "kids"));

/** A member may open an activity only when its tier is covered by the verified purchase. */
export const canOpen = (a: Pick<ActivityMeta, "tier">, access: { premium: boolean }) => a.tier === "basic" || access.premium;
