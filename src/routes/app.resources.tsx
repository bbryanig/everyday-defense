import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext } from "react";
import { BarChart3, ClipboardCheck, FileText, IdCard, Lightbulb, Lock, Printer } from "lucide-react";
import { TechniqueCard } from "@/components/member/TechniqueCard";
import type { CardResource } from "@/lib/resources";

const GROUPS = [
  { type: ["card"], title: "Printable Technique Cards" },
  { type: ["grid", "planner"], title: "Weekly Training Planners" },
  { type: ["checklist"], title: "Coaching Checklists" },
] as const;
import { resources } from "@/lib/resources";
import { AccessContext } from "@/lib/access-context";

export const Route = createFileRoute("/app/resources")({
  head: () => ({ meta: [
    { title: "Coaching Resources — Kids Kickboxing" },
    { name: "description", content: "Kids Kickboxing coaching checklists and planning tools." },
    { property: "og:title", content: "Coaching Resources — Kids Kickboxing" },
    { property: "og:description", content: "Kids Kickboxing coaching checklists and planning tools." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ResourcesPage });

function ResourcesPage() {
  const access = useContext(AccessContext);
  return (
    <div>
      <h1 className="text-2xl min-[380px]:text-3xl print:hidden">Bonus Resources</h1>
      <p className="mt-1 text-muted-foreground print:hidden">
        Printable technique cards, weekly training planners and coaching checklists — extra tools for better sessions.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-ink p-3 text-ink-foreground sm:grid-cols-4 print:hidden">
        {[[FileText, "Printable PDF files"], [Printer, "Easy to print"], [Lightbulb, "Practical and clear"], [BarChart3, "Supports real progress"]].map(([I, t]) => {
          const Icon = I as typeof FileText;
          return <div key={t as string} className="flex items-center gap-2 text-xs font-semibold uppercase"><Icon className="h-5 w-5 shrink-0 text-accent-text" />{t as string}</div>;
        })}
      </div>
      <div className="print:hidden">
      {GROUPS.map((g) => (
        <section key={g.title} className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl">{g.title}</h2>
            {g.type[0] === "card" && <button onClick={() => window.print()} className="flex items-center gap-2 text-sm font-semibold text-accent-text"><Printer className="h-4 w-4" /> Print all cards</button>}
          </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.filter((r) => (g.type as readonly string[]).includes(r.type)).map((r) => {
            const locked = r.tier === "premium" && !access?.premium;
            const Icon = r.type === "checklist" ? ClipboardCheck : r.type === "card" ? IdCard : FileText;
            return (
              <Link
                key={r.id}
                to="/app/resource/$resourceId"
                params={{ resourceId: r.id }}
                  className="group relative flex flex-col rounded-xl border border-border bg-card p-4 transition hover:border-primary min-[380px]:p-5"
              >
                {locked && (
                    <span className="mb-2 flex w-fit items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold min-[380px]:absolute min-[380px]:right-4 min-[380px]:top-4 min-[380px]:mb-0">
                    <Lock className="h-3 w-3" /> Premium
                  </span>
                )}
                <Icon className="h-6 w-6 text-accent-text" />
                <h2 className="mt-3 text-lg leading-snug group-hover:text-accent-text">{r.name}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {r.type === "checklist" ? `${r.items.length}-point checklist` : r.type === "card" ? "Printable technique card" : r.type === "grid" ? "Weekly table · MON–SUN" : "Fillable planning sheet"}
                </p>
              </Link>
            );
          })}
        </div>
          </section>
      ))}
      </div>
      <div className="hidden print:block">
        {resources.filter((r): r is CardResource => r.type === "card").map((c) => <TechniqueCard key={c.id} card={c} />)}
      </div>
    </div>
  );
}
