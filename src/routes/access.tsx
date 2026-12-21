import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { z } from "zod";
import { claimAccess } from "@/lib/access.functions";
import { TOKEN_KEY } from "@/lib/member-store";
import { seo } from "@/lib/seo";
import { BrandLogo } from "@/components/Brand";

export const Route = createFileRoute("/access")({
  validateSearch: z.object({ transaction: z.string().optional(), token: z.string().optional() }),
  head: () => ({ meta: seo("Open Your Member Area — PRACTICAL SELF-DEFENSE", "Open your PRACTICAL SELF-DEFENSE member area with the email used at checkout.") }),
  component: AccessPage,
});

function AccessPage() {
  const { transaction, token } = Route.useSearch();
  const navigate = useNavigate();
  const claim = useServerFn(claimAccess);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "pending" | "mismatch">("idle");

  useEffect(() => {
    if (token && /^[a-f0-9]{48}$/.test(token)) {
      localStorage.setItem(TOKEN_KEY, token);
      navigate({ to: "/app", replace: true });
    }
  }, [token, navigate]);

  // Auto-claim from the Hotmart thank-you redirect; retry while the purchase confirmation arrives.
  useEffect(() => {
    if (!transaction) return;
    let tries = 0;
    let stop = false;
    const run = async () => {
      setStatus("loading");
      const r = await claim({ data: { transaction } });
      if (stop) return;
      if (r.ok) {
        localStorage.setItem(TOKEN_KEY, r.token);
        navigate({ to: "/app", replace: true });
      } else if (++tries < 12) setTimeout(run, 5000);
      else setStatus("pending");
    };
    run();
    return () => {
      stop = true;
    };
  }, [transaction, claim, navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const r = await Promise.race([
          claim({ data: { email: email.trim() } }),
          new Promise<never>((_, rej) => setTimeout(() => rej(new Error("timeout")), 10000)),
        ]);
        if (r.ok) {
          localStorage.setItem(TOKEN_KEY, r.token);
          window.location.assign("/app");
        } else setStatus("pending");
        return;
      } catch {
        await new Promise((res) => setTimeout(res, 1000));
      }
    }
    setStatus("mismatch");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 text-ink-foreground">
      <div className="w-full max-w-md rounded-2xl bg-ink-soft p-8 shadow-2xl">
        <BrandLogo />
        <h1 className="mt-6 text-2xl">Open your member area</h1>
        {transaction && status === "loading" ? (
          <p className="mt-4 text-sm text-ink-muted">Confirming your purchase… this usually takes a few seconds.</p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <p className="text-sm text-ink-muted">Enter the email you used at checkout to open your member area.</p>
            <input
              required
              type="email"
              placeholder="Purchase email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-ink bg-ink px-4 py-3 text-sm text-ink-foreground outline-none focus:border-primary"
            />
            {status === "pending" && (
              <p role="alert" className="text-sm text-gold">We couldn't find an active purchase for this email yet. Check the email used at checkout, or try again in a minute if you just paid.</p>
            )}
            {status === "mismatch" && (
              <p role="alert" className="text-sm text-gold">Connection problem. Please check your internet and tap the button again.</p>
            )}
            <button disabled={status === "loading"} className="btn-cta w-full !py-3 text-sm">
              {status === "loading" ? "Checking…" : "Access my area"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
