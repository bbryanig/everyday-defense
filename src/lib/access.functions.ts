import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type Access = {
  name: string | null;
  email: string;
  basic: boolean;
  premium: boolean;
};

const COLS = "has_basic, has_premium";
type Flags = Record<"has_basic" | "has_premium", boolean>;
const anyAccess = (m: Flags) => m.has_basic || m.has_premium;

/** Exchange a Hotmart transaction code (thank-you redirect) or the purchase email for the member's private access token. */
export const claimAccess = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        transaction: z.string().trim().min(3).max(100).optional(),
        email: z.string().trim().email().max(320).optional(),
      })
      .refine((v) => v.transaction || v.email)
      .parse(d),
  )
  .handler(async ({ data }) => {
    const { getAdmin } = await import("./members.server");
    const db = await getAdmin();
    if (data.transaction) {
      const { data: p } = await db
        .from("purchases")
        .select("status, members(email, access_token)")
        .eq("transaction_code", data.transaction)
        .maybeSingle();
      const m = p?.members as unknown as { email: string; access_token: string } | null;
      if (!p || !m || p.status !== "approved") return { ok: false as const, reason: "pending" };
      return { ok: true as const, token: m.access_token };
    }
    const { data: m } = await db
      .from("members")
      .select(`id, access_token, ${COLS}`)
      .eq("email", data.email?.toLowerCase() ?? "")
      .maybeSingle();
    if (!m) return { ok: false as const, reason: "pending" };
    const { approvedFlags } = await import("./members.server");
    if (!anyAccess(await approvedFlags(m.id))) return { ok: false as const, reason: "pending" };
    return { ok: true as const, token: m.access_token };
  });

export const getAccess = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ token: z.string().regex(/^[a-f0-9]{48}$/) }).parse(d))
  .handler(async ({ data }): Promise<Access | null> => {
    const { getAdmin, approvedMemberAccess } = await import("./members.server");
    const db = await getAdmin();
    const { data: m, error } = await db
      .from("members")
      .select("id, name, email")
      .eq("access_token", data.token)
      .maybeSingle();
    if (error) throw new Error("Could not verify member access");
    if (!m) return null;
    const { flags } = await approvedMemberAccess(m.id);
    if (!anyAccess(flags)) return null;
    return {
      name: m.name,
      email: m.email,
      basic: flags.has_basic,
      premium: flags.has_premium,
    };
  });


/** Premium-only records never ship in the browser bundle: they are returned only for a verified Premium purchase. */
export const getPremiumContent = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ token: z.string().regex(/^[a-f0-9]{48}$/) }).parse(d))
  .handler(async ({ data }) => {
    const { getAdmin, approvedFlags } = await import("./members.server");
    const db = await getAdmin();
    const { data: m, error } = await db.from("members").select("id").eq("access_token", data.token).maybeSingle();
    if (error) throw new Error("Could not verify member access");
    if (!m || !(await approvedFlags(m.id)).has_premium) return null;
    const { premiumDetails, bonuses } = await import("./content.server");
    return { details: premiumDetails, bonuses };
  });
