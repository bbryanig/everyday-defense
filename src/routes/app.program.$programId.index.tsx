import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { activities, getProgram } from "@/lib/content";
import { useAccess } from "@/lib/access-context";
import { useMemberState } from "@/lib/member-store";
import { programProgress, weekProgress } from "@/lib/progress";
import { seo } from "@/lib/seo";
import { PageHeader, ProgressBar } from "@/components/member/Bits";

export const Route = createFileRoute("/app/program/$programId/")({
  head: () => ({ meta: seo("Program Overview — PRACTICAL SELF-DEFENSE", "Weekly curriculum, lessons and practical activities of this personal safety program.") }),
  component: ProgramPage,
});

function ProgramPage() {
  const { programId } = Route.useParams();
  const p = getProgram(programId);
  const access = useAccess();
  const state = useMemberState();
  if (!p) return <p className="py-16 text-center text-muted-foreground">Program not found. <Link to="/app" className="text-accent-text underline">Back to dashboard</Link></p>;
  const pr = programProgress(p, state);
  const programActs = activities.filter((a) => a.collection === p.id);
  const open = programActs.filter((a) => access.premium || a.tier === "basic");
  const next = p.weeks.flatMap((w) => w.lessons).find((l) => !state.lessons.includes(l.id));

  return (
    <div className="space-y-8">
      <PageHeader eyebrow={`${p.audience} · ${p.weeks.length}-Week Program`} title={p.name}>{p.description}</PageHeader>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="panel p-6">
          <h2 className="text-lg">Learning Objectives</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {p.objectives.map((o) => <li key={o} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 text-accent-text" />{o}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl bg-ink p-6 text-ink-foreground">
          <p className="eyebrow text-primary">Completion Status</p>
          <p className="mt-2 font-display text-4xl font-bold">{pr.percent}%</p>
          <p className="mt-1 text-sm text-ink-muted">{pr.done} of {pr.total} lessons completed</p>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-ink-muted">
            <div className="rounded-lg bg-ink-soft p-2"><dd className="font-display text-lg font-bold text-ink-foreground">{p.weeks.length}</dd><dt>Weeks</dt></div>
            <div className="rounded-lg bg-ink-soft p-2"><dd className="font-display text-lg font-bold text-ink-foreground">{pr.total}</dd><dt>Lessons</dt></div>
            <div className="rounded-lg bg-ink-soft p-2"><dd className="font-display text-lg font-bold text-ink-foreground">{open.length}</dd><dt>Activities</dt></div>
          </dl>
          {next ? (
            <Link to="/app/lesson/$lessonId" params={{ lessonId: next.id }} className="btn-cta mt-5 w-full !py-3 text-sm"><PlayCircle className="h-4 w-4" /> {pr.done ? "Continue" : "Start"} Program</Link>
          ) : <p className="mt-5 flex items-center gap-2 text-sm text-primary"><CheckCircle2 className="h-4 w-4" /> Program completed</p>}
          {!access.premium && <p className="mt-3 text-xs text-ink-muted">Your Basic plan includes {open.length} of the {programActs.length} activities in this program.</p>}
        </div>
      </section>

      <section aria-labelledby="curriculum">
        <h2 id="curriculum" className="text-xl">Weekly Curriculum</h2>
        <ol className="mt-4 space-y-3">
          {p.weeks.map((w) => {
            const ids = activities.filter((a) => a.collection === p.id && a.week === w.week && (access.premium || a.tier === "basic")).map((a) => a.id);
            const wp = weekProgress(p, w.week, state, ids);
            return (
              <li key={w.week}>
                <Link to="/app/program/$programId/week/$week" params={{ programId: p.id, week: String(w.week) }} className="group panel block p-5 transition hover:border-primary">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <div className="min-w-0">
                      <p className="eyebrow text-accent-text">Week {w.week}</p>
                      <h3 className="mt-1 text-lg leading-snug group-hover:text-accent-text">{w.title}</h3>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent-text" />
                  </div>
                  <ul className="mt-3 grid gap-1.5 text-sm text-muted-foreground sm:grid-cols-3">
                    {w.lessons.map((l) => (
                      <li key={l.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2">
                        {state.lessons.includes(l.id) ? <CheckCircle2 className="mt-0.5 h-4 w-4 text-accent-text" /> : <Circle className="mt-0.5 h-4 w-4" />}{l.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 text-xs text-muted-foreground">
                    <ProgressBar percent={wp.percent} label={`Week ${w.week} progress`} /><span>{ids.length} activities · {wp.percent}%</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
