// One individual image per activity, inside a fighting gym with pads/gloves/equipment.
// Modules 1-24 wired so far; each source image was inspected per activity.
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
import { activityImages13 } from "@/lib/activity-images-13";
import { activityImages14 } from "@/lib/activity-images-14";
import { activityImages15 } from "@/lib/activity-images-15";
import { activityImages16 } from "@/lib/activity-images-16";
import { activityImages17 } from "@/lib/activity-images-17";
import { activityImages18 } from "@/lib/activity-images-18";
import { activityImages19 } from "@/lib/activity-images-19";
import { activityImages20 } from "@/lib/activity-images-20";
import { activityImages21 } from "@/lib/activity-images-21";
import { activityImages22 } from "@/lib/activity-images-22";
import { activityImages23 } from "@/lib/activity-images-23";
import { activityImages24 } from "@/lib/activity-images-24";
export const activityImages: Record<string,string> = { ...activityImages1, ...activityImages2, ...activityImages3, ...activityImages4, ...activityImages5, ...activityImages6, ...activityImages7, ...activityImages8, ...activityImages9, ...activityImages10, ...activityImages11, ...activityImages12, ...activityImages13, ...activityImages14, ...activityImages15, ...activityImages16, ...activityImages17, ...activityImages18, ...activityImages19, ...activityImages20, ...activityImages21, ...activityImages22, ...activityImages23, ...activityImages24 };
export function activityImage(id?:string){ return id ? activityImages[id] : undefined; }
