import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { MemberState } from "./member-store";

export type Access = {
  memberId: string;
  name: string | null;
  email: string;
  basic: boolean;
  premium: boolean; monthly: boolean;
};


// Temporary preview access for Bryan to review/adjust the app (expires 2026-12-28).
const TEMP_PREVIEW_TOKEN = "aa20b9714aa939fb806123cdd01be8fb19ce07489aacf348";
const TEMP_PREVIEW_EXPIRES = Date.parse("2026-12-28T23:59:59-03:00");

const COLS = "has_basic, has_premium";
type Flags = Record<"has_basic" | "has_premium", boolean>;
const anyAccess = (m: Flags) => m.has_basic || m.has_premium;

export const memberProgressSchema = z.object({
  favorites: z.array(z.string().max(120)).max(360),
  completed: z.array(z.string().max(120)).max(360),
  lessons: z.array(z.string().max(120)).max(54),
  recent: z.array(z.string().max(120)).max(8),
  challenges: z.array(z.string().max(120)).max(18),
  days: z.array(z.number().int().min(1).max(30)).max(30),
  quiz: z.record(z.string(), z.number().int().min(0).max(3)),
  checks: z.array(z.string().max(180)).max(500),
  notes: z.record(z.string(), z.string().max(5000)),
});

const emptyState: MemberState = {
  favorites: [], completed: [], lessons: [], recent: [], challenges: [],
  days: [], quiz: {}, checks: [], notes: {},
};

/** Exchange a Hotmart transaction code (thank-you redirect) or purchase email for the member's private access token. */
export const claimAccess = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({
      transaction: z.string().trim().min(3).max(100).optional(),
      email: z.string().trim().email().max(320).optional(),
    }).refine((v) => v.transaction || v.email).parse(d),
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
    if (data.token === TEMP_PREVIEW_TOKEN && Date.now() < TEMP_PREVIEW_EXPIRES) {
      return { memberId: "temp-preview", name: "Preview", email: "preview@everyday-defense.local", basic: true, premium: true, monthly: false };
    }
    const { getAdmin, approvedMemberAccess } = await import("./members.server");
    const db = await getAdmin();
    const { data: m, error } = await db
      .from("members")
      .select("id, name, email")
      .eq("access_token", data.token)
      .maybeSingle();
    if (error) throw new Error("Could not verify member access");
    if (!m) return null;
    const { flags, monthly } = await approvedMemberAccess(m.id);
    if (!anyAccess(flags)) return null;
    return {
      memberId: m.id,
      name: m.name,
      email: m.email,
      basic: flags.has_basic,
      premium: flags.has_premium, monthly,
    };
  });

/** Load cross-device state only after verifying the private token and an approved purchase. */
export const getMemberProgress = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ token: z.string().regex(/^[a-f0-9]{48}$/) }).parse(d))
  .handler(async ({ data }): Promise<MemberState> => {
    const { getAdmin, approvedMemberAccess } = await import("./members.server");
    const db = await getAdmin();
    const { data: member, error } = await db.from("members").select("id").eq("access_token", data.token).maybeSingle();
    if (error) throw new Error("Could not verify member access");
    if (!member) throw new Error("Member access denied");
    const { flags } = await approvedMemberAccess(member.id);
    if (!anyAccess(flags)) throw new Error("Member access denied");
    const { data: row, error: progressError } = await db.from("member_progress").select("state").eq("member_id", member.id).maybeSingle();
    if (progressError) throw new Error("Could not load member progress");
    return row ? memberProgressSchema.parse(row.state) : emptyState;
  });

/** Save progress through the service-role server client; no direct client table access or RLS policy is added. */
export const saveMemberProgress = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({
    token: z.string().regex(/^[a-f0-9]{48}$/),
    state: memberProgressSchema,
  }).parse(d))
  .handler(async ({ data }) => {
    const { getAdmin, approvedMemberAccess } = await import("./members.server");
    const db = await getAdmin();
    const { data: member, error } = await db.from("members").select("id").eq("access_token", data.token).maybeSingle();
    if (error) throw new Error("Could not verify member access");
    if (!member) throw new Error("Member access denied");
    const { flags } = await approvedMemberAccess(member.id);
    if (!anyAccess(flags)) throw new Error("Member access denied");
    const { error: saveError } = await db.from("member_progress").upsert({
      member_id: member.id,
      state: data.state,
      updated_at: new Date().toISOString(),
    }, { onConflict: "member_id" });
    if (saveError) throw new Error("Could not save member progress");
    return { ok: true as const };
  });

/** Premium-only records never ship in the browser bundle: returned only after verified Premium purchase. */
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
