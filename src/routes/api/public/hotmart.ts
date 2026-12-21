import { createFileRoute } from "@tanstack/react-router";
import { timingSafeEqual } from "crypto";
import { z } from "zod";

const GRANT = ["PURCHASE_APPROVED", "PURCHASE_COMPLETE"];
const REVOKE = ["PURCHASE_REFUNDED", "PURCHASE_CHARGEBACK", "PURCHASE_CANCELED", "PURCHASE_PROTEST"];

const payload = z.object({
  event: z.string().max(100),
  data: z.object({
    buyer: z.object({ email: z.string().email().max(320), name: z.string().max(300).optional() }),
    product: z.object({ id: z.union([z.string(), z.number()]).optional(), name: z.string().max(300).optional() }),
    purchase: z.object({ transaction: z.string().min(3).max(100) }),
  }),
});

function sameSecret(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export const Route = createFileRoute("/api/public/hotmart")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["HOTMART_HOTTOK"];
        const hottok = request.headers.get("x-hotmart-hottok") ?? "";
        if (!secret || !hottok || !sameSecret(hottok, secret)) {
          return new Response("Unauthorized", { status: 401 });
        }
        const body = await request.json().catch(() => null);
        const parsed = payload.safeParse(body);
        if (!parsed.success) return new Response("Ignored", { status: 200 });
        const { event, data } = parsed.data;
        const rawProduct = JSON.stringify({ p: body?.data?.product, o: body?.data?.offer, c: body?.data?.checkout });
        if (!GRANT.includes(event) && !REVOKE.includes(event)) return new Response("Ignored");

        const { entitlementFor, getAdmin, recomputeMember } = await import("@/lib/members.server");
        try {
        const db = await getAdmin();
        const email = data.buyer.email.trim().toLowerCase();
        const { data: member, error } = await db
          .from("members")
          .upsert(data.buyer.name ? { email, name: data.buyer.name } : { email }, { onConflict: "email" })
          .select("id")
          .single();
        if (error || !member) {
          console.error("member upsert failed", error);
          return new Response("Error", { status: 500 });
        }
        const productId = String(data.product.id ?? "");
        const productName = data.product.name ?? "";
        const { error: purchaseError } = await db.from("purchases").upsert(
          {
            transaction_code: data.purchase.transaction,
            member_id: member.id,
            product_id: productId,
            product_name: productName,
            // Products of other catalogues are recorded but never unlock this member area.
            entitlement: entitlementFor(productName, productId, rawProduct) ?? "unrecognized",
            status: GRANT.includes(event) ? "approved" : "revoked",
            updated_at: new Date().toISOString(),
          },
          { onConflict: "transaction_code" },
        );
        if (purchaseError) throw new Error("Purchase update failed");
        await recomputeMember(member.id);
        return new Response("ok");
        } catch {
          console.error("Hotmart access update failed");
          return new Response("Could not update access", { status: 500 });
        }
      },
    },
  },
});
