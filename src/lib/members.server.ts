export type Entitlement = "basic" | "premium";

/**
 * Hotmart product codes of the PRACTICAL SELF-DEFENSE offers.
 * Pending: fill these once the new products exist in Hotmart. Until then a
 * purchase is recognised through HOTMART_PRODUCT_MAP or the product name only.
 */
export const PRODUCT_CODES: Record<Entitlement, string[]> = { basic: [], premium: [] };

/** Returns null for products that are not PRACTICAL SELF-DEFENSE, so they never unlock this member area. */
export function entitlementFor(productName: string, productId: string, rawPayload = ""): Entitlement | null {
  const hay = `${productId} ${rawPayload}`.toUpperCase();
  for (const tier of ["premium", "basic"] as const) {
    if (PRODUCT_CODES[tier].some((code) => hay.includes(code.toUpperCase()))) return tier;
  }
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
  const n = productName.toLowerCase();
  if (!/self[\s-]?defen[sc]e|personal safety/.test(n)) return null;
  return /premium|complete|\b320\b|\b300\b/.test(n) ? "premium" : "basic";
}

export async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

// Basic unlocks 240 activities (80 per audience); Premium unlocks all 360 (120 per audience) and the three bonuses.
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
  const { data, error } = await db.from("purchases").select("entitlement, status").eq("member_id", memberId);
  if (error) throw new Error("Could not verify purchases");
  return { flags: flagsForPurchases(data ?? []) };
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
