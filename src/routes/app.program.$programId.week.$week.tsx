import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Target, Trophy } from "lucide-react";
import { getProgram, weekActivities } from "@/lib/content";
import { useAccess } from "@/lib/access-context";
import { memberActions, useMemberState } from "@/lib/member-store";
import { weekProgress } from "@/lib/progress";
import { seo } from "@/lib/seo";
import { ActivityCard } from "@/components/member/ActivityCard";
import { PageHeader, PremiumNotice, ProgressBar } from "@/components/member/Bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/program/$programId/week/$week")({
  head: () => ({ meta: seo("Program Week — PRACTICAL SELF-DEFENSE", "Lessons, practical activities and the weekly challenge for this program week.") }),
  component: WeekPage,
});

function WeekPage() {
  const { programId, week } = Route.useParams();
  const p = getProgram(programId);
  const n = Number(week);
  const w = p?.weeks.find((x) => x.week === n);
  const access = useAccess();
  const state = useMemberState();
  if (!p || !w) return <p className="py-16 text-center text-muted-foreground">Week not found. <Link to="/app" className="text-accent-text underline">Back to dashboard</Link></p>;
  const acts = weekActivities(p.id, n);
  const open = acts.filter((a) => access.premium || a.tier === "basic");
  const wp = weekProgress(p, n, state, open.map((a) => a.id));
  const key = `${p.id}:${n}`;
  const challengeDone = state.challenges.includes(key);

  return (
    <div className="space-y-8">
      <Link to="/app/program/$programId" params={{ programId: p.id }} className="inline-flex items-center gap-1 text-sm font-semibold text-accent-text"><ArrowLeft className="h-4 w-4" /> {p.name}</Link>
      <PageHeader eyebrow={`Week ${w.week} of ${p.weeks.length}`} title={w.title} />

      <section className="panel p-6">
        <div className="mb-2 flex justify-between text-sm"><span className="font-semibold">Completion Progress</span><span className="text-muted-foreground">{wp.done} of {wp.total} · {wp.percent}%</span></div>
        <ProgressBar percent={wp.percent} label="Week progress" />
        <h2 className="mt-6 flex items-center gap-2 text-lg"><Target className="h-5 w-5 text-accent-text" /> Learning Objectives</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {w.objectives.map((o) => <li key={o} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 text-accent-text" />{o}</li>)}
        </ul>
      </section>

      <section aria-labelledby="lessons">
        <h2 id="lessons" className="text-xl">Lessons</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {w.lessons.map((l) => {
            const done = state.lessons.includes(l.id);
            return (
              <Link key={l.id} to="/app/lesson/$lessonId" params={{ lessonId: l.id }} className="group panel flex flex-col p-5 transition hover:border-primary">
                <span className="flex items-center justify-between"><span className="eyebrow text-accent-text">Lesson {l.number}</span>{done ? <CheckCircle2 className="h-4 w-4 text-accent-text" aria-label="Completed" /> : <Circle className="h-4 w-4 text-muted-foreground" />}</span>
                <h3 className="mt-2 text-base leading-snug group-hover:text-accent-text">{l.title}</h3>
                <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-accent-text">{done ? "Review lesson" : "Open lesson"} <ArrowRight className="h-4 w-4" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="activities">
        <h2 id="activities" className="text-xl">Practical Activities</h2>
        <p className="mt-1 text-sm text-muted-foreground">{acts.length} activities this week{access.premium ? "" : ` — ${open.length} included in your Basic plan`}.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{acts.map((a) => <ActivityCard key={a.id} a={a} />)}</div>
        {!access.premium && <div className="mt-5"><PremiumNotice title="Five more activities every week" text="Premium includes all ten practical activities for each program week." /></div>}
      </section>

      <section aria-labelledby="challenge" className="rounded-2xl bg-ink p-6 text-ink-foreground sm:p-8">
        <p className="eyebrow flex items-center gap-2 text-gold"><Trophy className="h-4 w-4" /> Weekly Challenge</p>
        <h2 id="challenge" className="mt-2 text-xl">{w.challenge.title}</h2>
        <p className="mt-2 max-w-3xl text-sm text-ink-muted">{w.challenge.description}</p>
        <ol className="mt-4 space-y-2 text-sm">
          {w.challenge.steps.map((s, i) => <li key={s} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-ink-soft text-xs font-bold text-primary">{i + 1}</span>{s}</li>)}
        </ol>
        <Button onClick={() => memberActions.toggle("challenges", key)} variant={challengeDone ? "secondary" : "default"} className="mt-6">
          <CheckCircle2 className="h-4 w-4" /> {challengeDone ? "Challenge completed" : "Mark challenge as completed"}
        </Button>
      </section>
    </div>
  );
}
