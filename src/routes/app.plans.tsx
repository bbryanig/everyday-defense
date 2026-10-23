import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext } from "react";
import { CalendarRange, Clock } from "lucide-react";
import { classTemplates } from "@/lib/class-templates";
import { plans, planVisible } from "@/lib/plans";
import { AccessContext } from "@/lib/access-context";

export const Route = createFileRoute("/app/plans")({
  head: () => ({ meta: [
    { title: "Practice Plans — Kids Kickboxing" },
    { name: "description", content: "Multi-week Kids Kickboxing practice plans for coaches." },
    { property: "og:title", content: "Practice Plans — Kids Kickboxing" },
    { property: "og:description", content: "Multi-week Kids Kickboxing practice plans for coaches." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: PlansPage });

function PlansPage() {
  const access = useContext(AccessContext);
  return (
    <div>
      <h1 className="text-2xl min-[380px]:text-3xl">Practice Plans</h1>
      <p className="mt-1 text-muted-foreground">
        Ready-made multi-week class plans built from your activity library. Open a plan and check off sessions as you teach them.
      </p>
      <h2 className="mt-8 text-xl">Ready-to-Use Class Templates</h2>
      <p className="mt-1 text-sm text-muted-foreground">Warm-up, footwork, striking, pad work, conditioning and cool-down — timed for you.</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {classTemplates.map((t) => (
          <Link key={t.id} to="/app/template/$templateId" params={{ templateId: t.id }} className="group flex flex-col rounded-xl border border-border bg-card p-5 transition hover:border-primary">
            <span className="flex w-fit items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-accent-text-foreground"><Clock className="h-3.5 w-3.5" />{t.minutes} min</span>
            <h3 className="mt-3 text-lg group-hover:text-accent-text">{t.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t.phases.length} timed phases · printable</p>
          </Link>
        ))}
      </div>
      <h2 className="mt-10 text-xl">Multi-Week Plans</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...plans].filter((p) => planVisible(p, access)).sort((a, b) => Number(b.tier.length > 7) - Number(a.tier.length > 7)).map((p) => {
          return (
            <Link
              key={p.id}
              to="/app/plan/$planId"
              params={{ planId: p.id }}
                className="group relative flex flex-col rounded-xl border border-border bg-card p-4 transition hover:border-primary min-[380px]:p-5"
            >
              {(p.tier === "curriculum12" || p.tier === "fasttrack4") && (
                <span className="mb-2 w-fit rounded-full bg-primary px-2.5 py-1 text-xs font-bold uppercase text-accent-text-foreground">Your program</span>
              )}
              <span className="eyebrow text-accent-text">{p.level}</span>
              <h2 className="mt-2 text-lg leading-snug group-hover:text-accent-text">{p.name}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
              <p className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <CalendarRange className="h-3.5 w-3.5" /> {p.weeks} weeks · {p.sessions.length} sessions · ~{p.minutes} min each
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
