export type Entitlement = "basic" | "premium";

/**
 * Hotmart product codes of the EVERYDAY DEFENSE offers (created 2026-12-21).
 * Only the base offers unlock the member area. Order bumps, upsells, the
 * monthly expansion and the "Take all" bump bundle are recorded as purchases
 * but never unlock Basic/Premium on their own: the base purchase in the same
 * checkout is what grants access.
 */
export const PRODUCT_CODES: Record<Entitlement, string[]> = {
  // Basic 170+ (9367405 / checkout C109113878B)
  basic: ["9367405", "C109113878B"],
  // Premium 360+ (9367481 / W109113973K),
  // Exclusive Offer bundle 360+ (9367949 / E109114633K),
  // Get Everything bundle (9367992 / C109114687E)
  premium: ["9367481", "W109113973K", "9367949", "E109114633K", "9367992", "C109114687E"],
};

/** Known Everyday Defense products that do not unlock the member area alone. */
export const NON_BASE_PRODUCT_IDS = [
  "9367558", // 12-Week upsell
  "9367591", // 4-Week downsell
  "9367663", // Student Progress order bump
  "9367751", // Motivation & Rewards order bump
  "9367822", // Personalized upsell
  "9367884", // Personalized (check) upsell
  "9368069", // Monthly Expansion subscription
  "9368141", // Take all the products above (order-bump bundle)
];

/** Returns null for products that are not a base EVERYDAY DEFENSE offer, so they never unlock this member area. */
export function entitlementFor(productName: string, productId: string, rawPayload = ""): Entitlement | null {
  const hay = `${productId} ${rawPayload}`.toUpperCase();
  for (const tier of ["premium", "basic"] as const) {
    if (PRODUCT_CODES[tier].some((code) => hay.includes(code.toUpperCase()))) return tier;
  }
  if (NON_BASE_PRODUCT_IDS.some((id) => hay.includes(id))) return null;
  // Optional explicit mapping: HOTMART_PRODUCT_MAP='{"123456":"premium","789":"basic"}'
  try {
    const raw = process.env["HOTMART_PRODUCT_MAP"];
    if (raw) {
      const value = (JSON.parse(raw) as Record<string, string>)[productId];
      if (value === "basic" || value === "premium") return value;
    }
  } catch {
    /* ignore malformed map */
  }
  // No product-name fallback: an unknown product must not unlock access just
  // because its name mentions self-defense (order bumps/upsells do).
  void productName;
  return null;
}

export async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

// Basic unlocks the 170+ collection; Premium unlocks all 360+ and the bonuses.
export function flagsFor(entitlements: Iterable<string>) {
  const ents = new Set(entitlements);
  const premium = ents.has("premium");
  return { has_basic: premium || ents.has("basic"), has_premium: premium };
}

export function flagsForPurchases(purchases: Iterable<{ entitlement: string; status: string }>) {
  return flagsFor([...purchases].filter((p) => p.status === "approved").map((p) => p.entitlement));
}

export async function approvedMemberAccess(memberId: string) {
  const db = await getAdmin();
  const { data, error } = await db.from("purchases").select("entitlement, status, product_id").eq("member_id", memberId);
  if (error) throw new Error("Could not verify purchases");
  return { flags: flagsForPurchases(data ?? []), monthly: (data ?? []).some((p) => String(p.product_id) === "9368069" && p.status === "approved") };
}

export async function approvedFlags(memberId: string) {
  return (await approvedMemberAccess(memberId)).flags;
}

export async function recomputeMember(memberId: string) {
  const db = await getAdmin();
  const flags = await approvedFlags(memberId);
  const { error } = await db.from("members").update({ ...flags, updated_at: new Date().toISOString() }).eq("id", memberId);
  if (error) throw new Error("Could not update member access");
}
