import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type Access = {
  name: string | null;
  email: string;
  basic: boolean;
  premium: boolean;
  progress: boolean;
  rewards: boolean;
  curriculum12: boolean;
  fasttrack4: boolean;
  customApp: boolean;
  monthlyUpdates: boolean;
};

const COLS = "has_basic, has_premium, has_progress, has_rewards, has_curriculum12, has_fasttrack4, has_custom_app";
type Flags = Record<
  "has_basic" | "has_premium" | "has_progress" | "has_rewards" | "has_curriculum12" | "has_fasttrack4" | "has_custom_app",
  boolean
>;
const anyAccess = (m: Flags) => Object.values(m).some((v) => v === true);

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
    const { flags, monthlyUpdates } = await approvedMemberAccess(m.id);
    if (!anyAccess(flags)) return null;
    return {
      name: m.name,
      email: m.email,
      basic: flags.has_basic,
      premium: flags.has_premium,
      progress: flags.has_progress,
      rewards: flags.has_rewards,
      curriculum12: flags.has_curriculum12,
      fasttrack4: flags.has_fasttrack4,
      customApp: flags.has_custom_app,
      monthlyUpdates,
    };
  });

export type CustomAppRequest = {
  gym_name: string;
  logo_url: string | null;
  primary_color: string | null;
  secondary_color: string | null;
  contact_email: string;
  notes: string | null;
  status: string;
};

async function memberWithCustomApp(token: string) {
  const { getAdmin, approvedFlags } = await import("./members.server");
  const db = await getAdmin();
  const { data: m } = await db
    .from("members")
    .select("id, email")
    .eq("access_token", token)
    .maybeSingle();
  if (!m || !(await approvedFlags(m.id)).has_custom_app) throw new Error("Not allowed");
  return { db, id: m.id, email: m.email };
}

export const getCustomApp = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ token: z.string().regex(/^[a-f0-9]{48}$/) }).parse(d))
  .handler(async ({ data }): Promise<CustomAppRequest | null> => {
    const { db, id } = await memberWithCustomApp(data.token);
    const { data: r } = await db
      .from("custom_app_requests")
      .select("gym_name, logo_url, primary_color, secondary_color, contact_email, notes, status")
      .eq("member_id", id)
      .maybeSingle();
    return r ?? null;
  });

const color = z.string().regex(/^#[0-9a-fA-F]{6}$/);
export const saveCustomApp = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        token: z.string().regex(/^[a-f0-9]{48}$/),
        gym_name: z.string().trim().min(2).max(120),
        // Uploaded logo is resized in the browser and stored as a small image data URL.
        logo_url: z
          .string()
          .max(400_000)
          .regex(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/)
          .or(z.string().trim().url().max(500))
          .or(z.literal("")),
        primary_color: color,
        secondary_color: color,
        contact_email: z.string().trim().email().max(320).or(z.literal("")),
        notes: z.string().trim().max(2000),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const { db, id, email } = await memberWithCustomApp(data.token);
    const { error } = await db.from("custom_app_requests").upsert(
      {
        member_id: id,
        gym_name: data.gym_name,
        logo_url: data.logo_url || null,
        primary_color: data.primary_color,
        secondary_color: data.secondary_color,
        contact_email: (data.contact_email || email).toLowerCase(),
        notes: data.notes || null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "member_id" },
    );
    if (error) throw new Error("Could not save");
    return { ok: true };
  });
