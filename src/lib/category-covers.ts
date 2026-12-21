import { activityImage } from "@/lib/activity-images";
import { appImages } from "@/lib/technique-image";

// Category covers: one distinct, inspected fight-gym image per category,
// taken from a representative drill in that same category.
const CATEGORY_COVER_ID: Record<string, string> = {
  "Warm-Ups & Conditioning": "ed-007",
  "Stance, Guard & Footwork": "ed-047",
  "Strikes: Palm Heels & Elbows": "ed-066",
  "Kicks & Knee Strikes": "ed-095",
  "Grab Releases & Wrist Escapes": "ed-127",
  "Choke Defenses": "ed-163",
  "Bear Hugs & Body Locks": "ed-182",
  "Ground Defense & Get-Ups": "ed-213",
  "Partner Drills & Pad Rounds": "ed-245",
  "MMA Combos, Clinch & Takedown Defense": "ed-272",
  "Real Scenarios: Robbery, Street & Home": "ed-301",
  "Anti-Bullying for Kids & Teens": "ed-338",
};

export function categoryImage(category: string, _n = 1) {
  const src = activityImage(CATEGORY_COVER_ID[category]) ?? appImages.hero;
  return { src, alt: `${category} — instructor-led self-defense class` };
}
