import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext } from "react";
import { CalendarRange, Lock } from "lucide-react";
import { plans, planVisible } from "@/lib/plans";
import { AccessContext } from "@/lib/access-context";
import { appImages } from "@/lib/technique-image";

export const Route = createFileRoute("/app/plans")({ component: PlansPage });

function PlansPage() {
  const access = useContext(AccessContext);
  return (
    <div>
      <h1 className="text-2xl min-[380px]:text-3xl">Class Plans</h1>
      <p className="mt-1 text-muted-foreground">
        Ready-made multi-week class plans built from your self-defense drill library. Open a plan and track your progress as you lead your class through each session.
      </p>
      <img src={appImages.planner} alt="Instructor planning self-defense classes with students in the gym" className="mt-5 aspect-[21/9] w-full rounded-2xl object-cover object-[center_30%]" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...plans].filter((p) => planVisible(p, access)).sort((a, b) => Number(b.tier.length > 7) - Number(a.tier.length > 7)).map((p) => {
          const locked = p.tier === "premium" && !access?.premium;
          return (
            <Link
              key={p.id}
              to="/app/plan/$planId"
              params={{ planId: p.id }}
                className="group relative flex flex-col rounded-xl border border-border bg-card p-4 transition hover:border-primary min-[380px]:p-5"
            >
              {locked && (
                  <span className="mb-2 flex w-fit items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold min-[380px]:absolute min-[380px]:right-4 min-[380px]:top-4 min-[380px]:mb-0">
                  <Lock className="h-3 w-3" /> YOUR LINEUP
                </span>
              )}
              {p.tier === "premium" && (
                <span className="mb-2 w-fit rounded-full bg-primary px-2.5 py-1 text-xs font-bold uppercase text-primary-foreground">Premium</span>
              )}
              <span className="eyebrow text-primary">{p.level}</span>
              <h2 className="mt-2 text-lg leading-snug group-hover:text-primary">{p.name}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
              <p className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <CalendarRange className="h-3.5 w-3.5" /> {p.weeks} weeks · {p.sessions.length} classes · ~{p.minutes} min each
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
