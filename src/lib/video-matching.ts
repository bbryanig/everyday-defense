import sources from "@/data/videos.json";
import type { Activity } from "@/lib/activities";

export const techniquePatterns: Record<string, RegExp> = {
  jab: /\bjabs?\b/i, cross: /\bcross(?:es)?\b|straight punch/i,
  hook: /\bhooks?\b/i, uppercut: /\buppercuts?\b/i,
  front: /front[ -]kicks?|push[ -]kicks?/i,
  roundhouse: /roundhouse|round[ -]kicks?|body[ -]kicks?|middle[ -]kicks?/i,
  low: /low[ -]kicks?/i, combo: /combo|combination|punch.{0,12}kick/i,
  slip: /\bslips?\b|\bduck\b|\broll\b|evasion|evade|dodge/i,
  footwork: /footwork|pivot|stance|balance|agility|ladder/i,
  shadow: /shadow[ -]?box/i, bag: /heavy[ -]bag|\bbag\b/i,
  pads: /\bpads?\b|focus mitt|\bmitts?\b|shield|paddle/i,
  partner: /partner|paired|pair up/i,
  conditioning: /conditioning|fitness|endurance|stamina/i,
  warmup: /warm[ -]?up|skipping|jump rope/i,
};

export function techniqueTags(text: string) {
  return Object.entries(techniquePatterns).filter(([, pattern]) => pattern.test(text)).map(([tag]) => tag);
}

const folderTags: Record<string, string[]> = {
  "Front Kicks": ["front"], "Roundhouse Kicks": ["roundhouse"],
  "Punch-Kick Combos": ["combo"], "Pad Work": ["pads"],
};

function activityWeights(activity: Activity) {
  const weights = new Map<string, number>();
  const fields: [string, number][] = [
    [activity.name, 8], [activity.objective, 6], [activity.steps.join(" "), 4],
    [activity.setup, 2], [activity.equipment.join(" "), 2],
  ];
  for (const [text, weight] of fields) {
    for (const tag of techniqueTags(text)) weights.set(tag, (weights.get(tag) ?? 0) + weight);
  }
  return weights;
}

export type MatchingSource = (typeof sources)[number];

export function rankTechniqueVideos(activity: Activity, pool: readonly MatchingSource[] = sources) {
  const weights = activityWeights(activity);
  return pool.map((source) => {
    const titleTags = techniqueTags(source.title);
    const tags = [...new Set([...titleTags, ...(folderTags[source.category] ?? [])])];
    const matchedTechniques = tags.filter((tag) => weights.has(tag));
    let score = matchedTechniques.reduce((sum, tag) => sum + (weights.get(tag) ?? 0) * (titleTags.includes(tag) ? 1.5 : 1), 0);
    // Technique families dominate equipment/context matches.
    const strikes = ["front", "roundhouse", "low", "jab", "cross", "hook", "uppercut", "combo"];
    const preferred = strikes.filter((tag) => weights.has(tag));
    if (preferred.length && !tags.some((tag) => preferred.includes(tag))) score *= 0.25;
    return { source, score, matchedTechniques };
  }).sort((a, b) => b.score - a.score || a.source.youtubeId.localeCompare(b.source.youtubeId));
}

function stableHash(value: string) {
  let hash = 2166136261;
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0;
}

export function closestTechniqueVideo(activity: Activity, pool: readonly MatchingSource[] = sources) {
  const ranked = rankTechniqueVideos(activity, pool);
  const best = ranked[0];
  if (!best) return undefined;
  // Rotate only within near-equal matches, not the whole category.
  const shortlist = ranked.filter((candidate) => candidate.score >= best.score * 0.9 && candidate.score > 0);
  if (!shortlist.length) {
    // No matching skill footage exists for some games/warmups. Use a stable,
    // explicit foundational reference, not an alleged exact demonstration.
    const fundamentals = ranked.filter((candidate) => candidate.source.category === "Pad Work");
    const fallback = fundamentals.length ? fundamentals : ranked;
    const selected = fallback[stableHash(activity.id) % fallback.length];
    return selected ? { ...selected, matchKind: "foundation" as const } : undefined;
  }
  const selected = shortlist[stableHash(activity.id) % shortlist.length];
  return selected ? { ...selected, matchKind: "technique" as const } : undefined;
}