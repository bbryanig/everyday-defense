// One individual generated image per activity (360/360), inside a fighting gym with pads/gloves/equipment.
// No text, no logo, no sliced contact sheet; each source image was inspected per activity.
import { activityImages1 } from "@/lib/activity-images-1";
import { activityImages2 } from "@/lib/activity-images-2";
import { activityImages3 } from "@/lib/activity-images-3";
import { activityImages4 } from "@/lib/activity-images-4";
export const activityImages: Record<string,string> = { ...activityImages1, ...activityImages2, ...activityImages3, ...activityImages4 };
export function activityImage(id?:string){ return id ? activityImages[id] : undefined; }
