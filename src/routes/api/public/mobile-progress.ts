import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { memberProgressSchema } from "@/lib/access.functions";

const requestSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("load") }),
  z.object({ action: z.literal("save"), state: memberProgressSchema }),
]);

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export const Route = createFileRoute("/api/public/mobile-progress")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authorization = request.headers.get("authorization") ?? "";
        const match = /^Bearer ([a-f0-9]{48})$/.exec(authorization);
        const token = match?.[1];
        if (!token) return json({ ok: false, error: "unauthorized" }, 401);

        const raw = await request.json().catch(() => null);
        const parsed = requestSchema.safeParse(raw);
        if (!parsed.success) return json({ ok: false, error: "invalid_request" }, 400);

        try {
          const { getAdmin, approvedMemberAccess } = await import("@/lib/members.server");
          const db = await getAdmin();
          const { data: member, error: memberError } = await db
            .from("members")
            .select("id")
            .eq("access_token", token)
            .maybeSingle();
          if (memberError) throw new Error("Could not verify member");
          if (!member) return json({ ok: false, error: "unauthorized" }, 401);

          const { flags } = await approvedMemberAccess(member.id);
          if (!flags.has_basic) return json({ ok: false, error: "purchase_required" }, 403);

          if (parsed.data.action === "load") {
            const { data: row, error } = await db
              .from("member_progress")
              .select("state, updated_at")
              .eq("member_id", member.id)
              .maybeSingle();
            if (error) throw new Error("Could not load member progress");
            return json({ ok: true, state: row?.state ?? null, updatedAt: row?.updated_at ?? null });
          }

          const { error } = await db.from("member_progress").upsert({
            member_id: member.id,
            state: parsed.data.state,
            updated_at: new Date().toISOString(),
          }, { onConflict: "member_id" });
          if (error) throw new Error("Could not save member progress");
          return json({ ok: true });
        } catch {
          console.error("Mobile progress request failed");
          return json({ ok: false, error: "server_error" }, 500);
        }
      },
    },
  },
});
