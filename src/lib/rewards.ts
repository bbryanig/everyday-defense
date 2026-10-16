import data from "@/data/rewards.json";

export type Badge = { id: string; name: string; icon: string; description: string; howToEarn: string };
export type RewardSystem = { id: string; name: string; bestFor: string; description: string; rules: string[] };
export type RewardIdea = { title: string; text: string };

const typed = data as { badges: Badge[]; systems: RewardSystem[]; ideas: RewardIdea[] };
export const badges = typed.badges;
export const rewardSystems = typed.systems;
export const rewardIdeas = typed.ideas;
