import data from "@/data/lessons.json";

export type QuizQuestion = { question: string; options: string[]; answer: number; explanation: string };
export type Lesson = {
  id: string;
  program: string;
  week: number;
  number: number;
  title: string;
  intro: string;
  objective: string;
  explanation: string[];
  concepts: { term: string; definition: string }[];
  examples: string[];
  guidedActivity: { title: string; steps: string[] };
  safety: string;
  takeaways: string[];
  quiz: QuizQuestion[];
  videoStatus?: "not-produced" | "ready" | "pending-review";
  videoNote?: string;
};

export const lessons = data as Lesson[];
export const getLesson = (id: string) => lessons.find((l) => l.id === id);
