import details from "@/data/premium/activity-details.json";
import bonusData from "@/data/premium/bonuses.json";
import type { Bonus, DetailMap } from "./content";

export const premiumDetails = details as DetailMap;
export const bonuses = bonusData as Bonus[];
