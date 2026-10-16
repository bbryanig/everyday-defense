export type Entitlement =
  | "basic"
  | "premium"
  | "progress"
  | "rewards"
  | "bundle"
  | "curriculum12"
  | "fasttrack4"
  | "customapp";

// Hotmart checkout codes that always unlock everything (special All-in-One offers).
export const BUNDLE_CODES = ["A107983920C"];

export function entitlementFor(productName: string, productId: string, rawPayload = ""): Entitlement {
  // Optional explicit mapping: HOTMART_PRODUCT_MAP='{"123456":"premium","789":"progress"}'
  try {
    const raw = process.env["HOTMART_PRODUCT_MAP"];
    if (raw) {
      const map = JSON.parse(raw) as Record<string, Entitlement>;
      if (map[productId]) return map[productId];
    }
  } catch {
    /* ignore malformed map */
  }
  const hay = `${productId} ${rawPayload}`.toUpperCase();
  if (BUNDLE_CODES.some((c) => hay.includes(c))) return "bundle";
  const n = productName.toLowerCase();
  // Funnel products (upsell 1, downsell 1, upsell 2) — checked first so their names never fall through to basic.
  if (/12[\s-]?week/.test(n)) return "curriculum12";
  if (/\b4[\s-]?week/.test(n) || n.includes("fast-track") || n.includes("fast track")) return "fasttrack4";
  if (n.includes("custom") || n.includes("branded") || n.includes("white label") || n.includes("white-label"))
    return "customapp";
  if (n.includes("bundle") || n.includes("all-in-one") || n.includes("all in one") || n.includes("everything"))
    return "bundle";
  if (n.includes("progress") || n.includes("tracking") || n.includes("belt")) return "progress";
  if (n.includes("reward") || n.includes("motivation")) return "rewards";
  if (n.includes("premium") || n.includes("complete") || /\b300\+?/.test(n)) return "premium";
  return "basic";
}

export async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

// Any approved purchase unlocks every extra area (upsells/order bumps are marketing only).
// Only the activity library is tiered: Premium/Bundle unlock the 168 premium activities.
export function flagsFor(entitlements: Iterable<string>) {
  const ents = new Set(entitlements);
  const paid = ents.size > 0;
  const all = ents.has("bundle") || ents.has("premium");
  return {
    has_premium: all,
    has_basic: paid,
    has_progress: paid,
    has_rewards: paid,
    has_curriculum12: paid,
    has_fasttrack4: paid,
    has_custom_app: paid,
  };
}

export async function recomputeMember(memberId: string) {
  const db = await getAdmin();
  const { data } = await db
    .from("purchases")
    .select("entitlement")
    .eq("member_id", memberId)
    .eq("status", "approved");
  await db
    .from("members")
    .update({ ...flagsFor((data ?? []).map((p) => p.entitlement)), updated_at: new Date().toISOString() })
    .eq("id", memberId);
}
