import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext, useEffect, useState } from "react";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { getPlan, planVisible } from "@/lib/plans";
import { getActivity } from "@/lib/activities";
import { AccessContext } from "@/lib/access-context";

export const Route = createFileRoute("/app/plan/$planId")({
  head: () => ({ meta: [
    { title: "Practice Plan — Kids Kickboxing" },
    { name: "description", content: "Teach and track sessions from your Kids Kickboxing practice plan." },
    { property: "og:title", content: "Practice Plan — Kids Kickboxing" },
    { property: "og:description", content: "Teach and track sessions from your Kids Kickboxing practice plan." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: PlanDetailPage });

function usePlanProgress(planId: string, count: number) {
  const key = `kmt_plan_${planId}`;
  const [done, setDone] = useState<boolean[]>(() => Array(count).fill(false));
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
      setDone(Array.from({ length: count }, (_, i) => Boolean(saved[i])));
    } catch {
      setDone(Array(count).fill(false));
    }
  }, [key, count]);
  const toggle = (i: number) => {
    setDone((cur) => {
      const next = cur.map((v, j) => (j === i ? !v : v));
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  };
  return { done, toggle };
}

function PlanDetailPage() {
  const { planId } = Route.useParams();
  const access = useContext(AccessContext);
  const plan = getPlan(planId);
  const { done, toggle } = usePlanProgress(planId, plan?.sessions.length ?? 0);

  if (!plan || !planVisible(plan, access ?? null)) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-foreground">Plan not found.</p>
        <Link to="/app/plans" className="mt-3 inline-block text-primary underline">Back to plans</Link>
      </div>
    );
  }

  if (plan.tier === "premium" && !access?.premium) {
    return (
      <div className="mx-auto max-w-lg py-12 text-center sm:py-20">
        <Lock className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-4 text-2xl">{plan.name} is a Premium plan</h1>
        <p className="mt-2 text-muted-foreground">
          Upgrade to the Premium library to unlock this plan plus every premium activity, game and challenge.
        </p>
        <div className="mt-6 grid gap-3 sm:flex sm:justify-center">
          <a href="https://pay.hotmart.com/E107903531I?off=72bqrcek&checkoutMode=10" target="_blank" rel="noreferrer" className="btn-cta w-full !px-4 text-sm sm:w-auto">Upgrade to Premium</a>
          <Link to="/app/plans" className="inline-flex min-h-11 items-center justify-center rounded-lg border px-4 text-sm font-semibold">Back to plans</Link>
        </div>
      </div>
    );
  }

  const completed = done.filter(Boolean).length;

  return (
    <div>
      <Link to="/app/plans" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All plans
      </Link>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 sm:flex sm:flex-wrap sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <span className="eyebrow text-primary">{plan.level} · {plan.weeks} weeks</span>
          <h1 className="mt-1 text-2xl leading-tight sm:text-3xl">{plan.name}</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{plan.description}</p>
        </div>
        <div className="shrink-0 rounded-xl border border-border bg-card px-3 py-3 text-center sm:px-5">
          <p className="text-2xl font-bold text-primary">{completed}/{plan.sessions.length}</p>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">sessions taught</p>
        </div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full bg-primary transition-all" style={{ width: `${(completed / plan.sessions.length) * 100}%` }} />
      </div>

      <div className="mt-8 space-y-4">
        {plan.sessions.map((s, i) => (
          <div key={i} className={`rounded-xl border bg-card p-4 sm:p-5 ${done[i] ? "border-primary/50 opacity-75" : "border-border"}`}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:gap-4">
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">Session {i + 1}</p>
                <h2 className="mt-1 text-lg">{s.focus}</h2>
              </div>
              <button
                onClick={() => toggle(i)}
                className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition sm:gap-2 sm:px-3 sm:text-sm ${
                  done[i] ? "bg-primary text-primary-foreground" : "border border-border hover:border-primary"
                }`}
              >
                <Check className="h-4 w-4" /> {done[i] ? "Taught" : "Mark taught"}
              </button>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {s.blocks.map((b, j) => {
                const a = getActivity(b.activity);
                if (!a) return null;
                return (
                  <Link
                    key={j}
                    to="/app/activity/$id"
                    params={{ id: a.id }}
                    className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm transition hover:border-primary"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wide text-muted-foreground">{b.label}</span>
                      <span className="font-medium">{a.name}</span>
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">{a.duration} min</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
