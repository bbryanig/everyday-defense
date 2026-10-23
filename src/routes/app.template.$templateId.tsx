import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext } from "react";
import { ArrowLeft, CheckCircle2, Clock, Lock, Printer } from "lucide-react";
import { getTemplate } from "@/lib/class-templates";
import { AccessContext } from "@/lib/access-context";
import activities from "@/data/activities.json";

export const Route = createFileRoute("/app/template/$templateId")({
  head: () => ({ meta: [
    { title: "Class Template — Kids Kickboxing" },
    { name: "description", content: "A ready-to-use Kids Kickboxing class plan with timed phases." },
    { property: "og:title", content: "Class Template — Kids Kickboxing" },
    { property: "og:description", content: "A ready-to-use Kids Kickboxing class plan with timed phases." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: TemplatePage });

const nameOf = (id: string) => (activities as { id: string; name: string }[]).find((a) => a.id === id)?.name ?? id;

function TemplatePage() {
  const { templateId } = Route.useParams();
  const access = useContext(AccessContext);
  const t = getTemplate(templateId);
  if (!t) return <p className="py-20 text-center text-muted-foreground">Template not found.</p>;
  if (!access?.basic) return <div className="py-20 text-center"><Lock className="mx-auto h-10 w-10 text-gold" /><p className="mt-3">Available with any approved purchase.</p></div>;
  let start = 0;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between print:hidden">
        <Link to="/app/plans" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All plans</Link>
        <button onClick={() => window.print()} className="flex items-center gap-2 text-sm font-semibold text-accent-text"><Printer className="h-4 w-4" /> Print</button>
      </div>
      <h1 className="mt-4 text-2xl min-[380px]:text-3xl">{t.name}</h1>
      <p className="mt-2 text-muted-foreground">{t.description}</p>
      <ol className="mt-6 space-y-4">
        {t.phases.map((p, i) => {
          const from = start; start += p.minutes;
          return (
            <li key={p.name} className="break-inside-avoid rounded-xl border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg">{i + 1}. {p.name}</h2>
                <span className="flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-accent-text-foreground"><Clock className="h-3.5 w-3.5" />{p.minutes} min · {from}–{start}′</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.goal}</p>
              {p.activities.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.activities.map((a) => <Link key={a} to="/app/activity/$id" params={{ id: a }} className="rounded-lg border px-3 py-1.5 text-sm hover:border-primary">{nameOf(a)}</Link>)}
                </div>
              )}
              <ul className="mt-3 space-y-1 text-sm">{p.cues.map((c) => <li key={c} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />{c}</li>)}</ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
