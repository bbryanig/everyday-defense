import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const claimSchema = z.object({
  email: z.string().trim().email().max(320).optional(),
  transaction: z.string().trim().min(3).max(100).optional(),
}).refine((value) => Boolean(value.email) !== Boolean(value.transaction));

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export const Route = createFileRoute("/api/public/mobile-access")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const raw = await request.json().catch(() => null);
        const parsed = claimSchema.safeParse(raw);
        if (!parsed.success) return json({ ok: false, error: "invalid_request" }, 400);

        try {
          const { getAdmin, approvedMemberAccess } = await import("@/lib/members.server");
          const db = await getAdmin();
          let memberId: string | null = null;

          if (parsed.data.transaction) {
            const { data: purchase, error } = await db
              .from("purchases")
              .select("member_id, status")
              .eq("transaction_code", parsed.data.transaction)
              .maybeSingle();
            if (error) throw new Error("Could not verify transaction");
            if (!purchase || purchase.status !== "approved") return json({ ok: false, error: "purchase_not_approved" }, 403);
            memberId = purchase.member_id;
          } else {
            const { data: member, error } = await db
              .from("members")
              .select("id")
              .eq("email", parsed.data.email!.toLowerCase())
              .maybeSingle();
            if (error) throw new Error("Could not find member");
            if (!member) return json({ ok: false, error: "purchase_not_found" }, 404);
            memberId = member.id;
          }

          const { flags } = await approvedMemberAccess(memberId);
          if (!flags.has_basic) return json({ ok: false, error: "purchase_not_approved" }, 403);

          const { data: member, error: memberError } = await db
            .from("members")
            .select("name, email, access_token")
            .eq("id", memberId)
            .maybeSingle();
          if (memberError) throw new Error("Could not load member account");
          if (!member) return json({ ok: false, error: "member_not_found" }, 404);

          return json({
            ok: true,
            accessToken: member.access_token,
            name: member.name,
            email: member.email,
            plan: flags.has_premium ? "premium" : "basic",
          });
        } catch {
          console.error("Mobile access claim failed");
          return json({ ok: false, error: "server_error" }, 500);
        }
      },
    },
  },
});
