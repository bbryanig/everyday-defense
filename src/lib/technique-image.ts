import UNIQUE from "@/data/activity-images.json";
import jab from "@/assets/tech/jab.jpg";
import cross from "@/assets/tech/cross.jpg";
import hook from "@/assets/tech/hook.jpg";
import uppercut from "@/assets/tech/uppercut.jpg";
import teep from "@/assets/tech/teep.jpg";
import roundhouse from "@/assets/tech/roundhouse.jpg";
import knee from "@/assets/tech/knee.jpg";
import elbow from "@/assets/tech/elbow.jpg";
import clinch from "@/assets/tech/clinch.jpg";
import guard from "@/assets/tech/guard.jpg";
import check from "@/assets/tech/check.jpg";
import slip from "@/assets/tech/slip.jpg";
import footwork from "@/assets/tech/footwork.jpg";
import bag from "@/assets/tech/bag.jpg";
import partner from "@/assets/tech/partner.jpg";
import game from "@/assets/tech/game.jpg";
import conditioning from "@/assets/tech/conditioning.jpg";
import warmup from "@/assets/tech/warmup.jpg";
import coordination from "@/assets/tech/coordination.jpg";
import shadow from "@/assets/tech/shadow.jpg";
import pads from "@/assets/tech/pads.jpg";

type Img = { src: string; alt: string };
const T: Record<string, { src: string; alt: string; words: RegExp }> = {
  teep: { src: teep, alt: "Child throwing a teep push kick into a kick shield", words: /\bteeps?\b|push kick/g },
  roundhouse: { src: roundhouse, alt: "Child throwing a roundhouse kick into kick pads", words: /roundhouse|round kick|low kick|switch kick|body kick|\bkicks?\b/g },
  check: { src: check, alt: "Child checking a low kick with a raised shin", words: /\bcheck(s|ing)?\b|shin block/g },
  knee: { src: knee, alt: "Child driving a straight knee into a kick shield", words: /\bknees?\b/g },
  elbow: { src: elbow, alt: "Child throwing a controlled elbow strike into a pad", words: /\belbows?\b/g },
  clinch: { src: clinch, alt: "Two children practicing the Kickboxing clinch", words: /clinch|plum|neck tie|collar tie/g },
  uppercut: { src: uppercut, alt: "Child throwing an uppercut into a coach's mitt", words: /uppercuts?/g },
  hook: { src: hook, alt: "Child throwing a lead hook into a focus mitt", words: /\bhooks?\b/g },
  cross: { src: cross, alt: "Child throwing a rear cross punch into a mitt", words: /\bcross(es)?\b|rear hand|straight right/g },
  jab: { src: jab, alt: "Child throwing a jab into a coach's focus mitt", words: /\bjabs?\b|\bpunch(es|ing)?\b/g },
  slip: { src: slip, alt: "Child slipping a pool-noodle jab from the coach", words: /\bslip|\bduck|parry|parries|lean back|evade|dodge/g },
  guard: { src: guard, alt: "Child holding a tight high guard", words: /\bguard\b|\bblock(s|ing)?\b|shield|cover up|defen[cs]e/g },
  footwork: { src: footwork, alt: "Kids in stance stepping and pivoting on floor markings", words: /footwork|stance|pivot|step(s|ping)?\b|angle|compass|shuffle/g },
  bag: { src: bag, alt: "Child punching a heavy bag held by the coach", words: /heavy bag|\bbags?\b/g },
  pads: { src: pads, alt: "Child hitting a combination on kick pads", words: /thai pads?|pad holder|focus mitts?|\bpads?\b|combo/g },
  shadow: { src: shadow, alt: "Child shadowboxing in front of a mirror", words: /shadow|mirror/g },
  coordination: { src: coordination, alt: "Child stepping through an agility ladder", words: /ladder|coordination|reaction|rhythm|balance/g },
  conditioning: { src: conditioning, alt: "Kids doing sprints and squat jumps between cones", words: /sprint|burpee|squat|push-?ups?|plank|conditioning|circuit/g },
  warmup: { src: warmup, alt: "Kids warming up with skipping rope and arm circles", words: /warm-?up|skipping|jump rope|arm circles|stretch/g },
  game: { src: game, alt: "Kids playing a Kickboxing tag game with noodles and cones", words: /\btag\b|\bgame\b|relay|tail|noodle|statue/g },
  partner: { src: partner, alt: "Two kids taking turns striking a kick shield", words: /partner/g },
};

const CAT: Record<string, string> = {
  "Warm-Ups": "warmup", "Striking Fundamentals": "jab", Punches: "jab", Kicks: "roundhouse", "Kick Combinations": "roundhouse",
  Footwork: "footwork", Defense: "guard", Movement: "footwork", Coordination: "coordination", "Pad Work": "pads",
  "Partner Drills": "partner", "Bag Work": "bag", Games: "game", Challenges: "conditioning", Conditioning: "conditioning",
};

// Category is the strongest signal; then the technique the name/steps describe most.
const LOCK: Record<string, string[]> = {
  Kicks: ["teep", "roundhouse", "check"], "Kick Combinations": ["roundhouse", "teep", "pads"], Punches: ["jab", "cross", "hook", "uppercut"],
  Defense: ["guard", "slip", "check"], "Bag Work": ["bag"], "Pad Work": ["pads", "teep", "roundhouse", "knee", "elbow"],
  Footwork: ["footwork"], Movement: ["footwork", "slip"], Coordination: ["coordination", "shadow"],
  "Warm-Ups": ["warmup", "shadow"], Conditioning: ["conditioning"],
};

export function techniqueImage(a: { id?: string; name: string; category: string; objective: string; steps: string[] }): Img {
  const u = a.id ? (UNIQUE as Record<string, string>)[a.id] : undefined;
  if (u) return { src: u, alt: `Kids kickboxing: ${a.name} (${a.category})` };
  const name = a.name.toLowerCase();
  const body = `${a.objective} ${a.steps.join(" ")}`.toLowerCase();
  const allowed = LOCK[a.category] ?? Object.keys(T);
  let best = CAT[a.category] ?? "jab";
  let bestScore = 0;
  for (const k of allowed) {
    const t = T[k]; if (!t) continue;
    const s = (name.match(t.words)?.length ?? 0) * 4 + (body.match(t.words)?.length ?? 0);
    if (s > bestScore) { bestScore = s; best = k; }
  }
  const r = T[best] ?? T['jab']!; return { src: r.src, alt: r.alt };
}
