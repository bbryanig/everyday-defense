export type Entitlement =
  | "basic"
  | "premium"
  | "progress"
  | "rewards"
  | "bundle"
  | "curriculum12"
  | "fasttrack4"
  | "customapp"
  | "expansion";
// Expansion is independent of the Basic/Premium library tier.
export const EXPANSION_PRODUCT_CODE = "B108207636X";
export function isExpansionProduct(productName: string, productId: string, rawPayload = "") {
  return `${productId} ${rawPayload}`.includes(EXPANSION_PRODUCT_CODE)
    || /ultimate drills\s*&\s*lesson plans expansion/i.test(productName.replace(/&amp;/gi, "&"));
}

// Hotmart checkout codes that always unlock everything (special All-in-One offers).
export const BUNDLE_CODES = ["A107983920C"];

export function entitlementFor(productName: string, productId: string, rawPayload = ""): Entitlement {
  // Known checkout products take precedence over marketing names.
  if (isExpansionProduct(productName, productId, rawPayload)) return "expansion";
  if (`${productId} ${rawPayload}`.includes("Q108064137U")) return "basic";
  if (`${productId} ${rawPayload}`.includes("I108064159Q")) return "premium";
  // Optional explicit mapping: HOTMART_PRODUCT_MAP='{"123456":"premium","789":"progress"}'
  try {
    const raw = process.env["HOTMART_PRODUCT_MAP"];
    if (raw) {
      const map = JSON.parse(raw) as Record<string, Entitlement>;
      const value = map[productId];
      if (value && ["basic", "premium", "progress", "rewards", "bundle", "curriculum12", "fasttrack4", "customapp", "expansion"].includes(value)) return value;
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
  const allowed = new Set(["basic", "premium", "progress", "rewards", "bundle", "curriculum12", "fasttrack4", "customapp", "expansion"]);
  const ents = new Set([...entitlements].filter((entitlement) => allowed.has(entitlement)));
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

export function flagsForPurchases(purchases: Iterable<{ entitlement: string; status: string }>) {
  return flagsFor([...purchases].filter((p) => p.status === "approved").map((p) => p.entitlement));
}

type Purchase = { entitlement: string; status: string; product_name?: string | null; product_id?: string | null };

export function monthlyUpdatesForPurchases(purchases: Iterable<Purchase>) {
  return [...purchases].some((p) => p.status === "approved" &&
    (p.entitlement === "expansion" || isExpansionProduct(p.product_name ?? "", p.product_id ?? "")));
}

export async function approvedMemberAccess(memberId: string) {
  const db = await getAdmin();
  const { data, error } = await db.from("purchases").select("entitlement, status, product_name, product_id").eq("member_id", memberId);
  if (error) throw new Error("Could not verify purchases");
  return { flags: flagsForPurchases(data ?? []), monthlyUpdates: monthlyUpdatesForPurchases(data ?? []) };
}

export async function approvedFlags(memberId: string) {
  return (await approvedMemberAccess(memberId)).flags;
}

export async function recomputeMember(memberId: string) {
  const db = await getAdmin();
  const flags = await approvedFlags(memberId);
  const { error } = await db
    .from("members")
    .update({ ...flags, updated_at: new Date().toISOString() })
    .eq("id", memberId);
  if (error) throw new Error("Could not update member access");
}
