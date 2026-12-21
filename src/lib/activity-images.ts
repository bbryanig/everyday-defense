// One individual image per activity, inside a fighting gym with pads/gloves/equipment.
// Modules 1-12 wired so far; each source image was inspected per activity.
import { activityImages1 } from "@/lib/activity-images-1";
import { activityImages2 } from "@/lib/activity-images-2";
import { activityImages3 } from "@/lib/activity-images-3";
import { activityImages4 } from "@/lib/activity-images-4";
import { activityImages5 } from "@/lib/activity-images-5";
import { activityImages6 } from "@/lib/activity-images-6";
import { activityImages7 } from "@/lib/activity-images-7";
import { activityImages8 } from "@/lib/activity-images-8";
import { activityImages9 } from "@/lib/activity-images-9";
import { activityImages10 } from "@/lib/activity-images-10";
import { activityImages11 } from "@/lib/activity-images-11";
import { activityImages12 } from "@/lib/activity-images-12";
export const activityImages: Record<string,string> = { ...activityImages1, ...activityImages2, ...activityImages3, ...activityImages4, ...activityImages5, ...activityImages6, ...activityImages7, ...activityImages8, ...activityImages9, ...activityImages10, ...activityImages11, ...activityImages12 };
export function activityImage(id?:string){ return id ? activityImages[id] : undefined; }
