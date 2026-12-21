import { createFileRoute, Link } from "@tanstack/react-router";
import { activities, allLessonRefs, collections, programs } from "@/lib/content";
import { useAccess } from "@/lib/access-context";
import { useMemberState } from "@/lib/member-store";
import { libraryProgress, programProgress } from "@/lib/progress";
import { seo } from "@/lib/seo";
import { PageHeader, ProgressBar } from "@/components/member/Bits";

export const Route = createFileRoute("/app/progress")({
  head: () => ({ meta: seo("Student Progress — PRACTICAL SELF-DEFENSE", "Lessons, activities, knowledge checks and challenges you have completed.") }),
  component: ProgressPage,
});

function ProgressPage() {
  const access = useAccess();
  const state = useMemberState();
  const lib = libraryProgress(state, access.premium);
  const quizzes = Object.entries(state.quiz);
  const stats: [string, string][] = [
    ["Lessons completed", `${state.lessons.length} / ${allLessonRefs.length}`],
    ["Activities completed", `${lib.done} / ${lib.total}`],
    ["Weekly challenges", `${state.challenges.length} / 18`],
    ["Knowledge checks taken", `${quizzes.length} / ${allLessonRefs.length}`],
  ];
  return (
    <div className="space-y-8">
      <PageHeader title="Student Progress">Everything here reflects what you have actually marked as completed on this device.</PageHeader>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([k, v]) => <div key={k} className="panel p-5"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd></div>)}
      </dl>

      <section>
        <h2 className="text-xl">Programs</h2>
        <div className="mt-4 space-y-3">
          {programs.map((p) => {
            const pr = programProgress(p, state);
            return (
              <Link key={p.id} to="/app/program/$programId" params={{ programId: p.id }} className="panel block p-5 hover:border-primary">
                <div className="mb-2 flex flex-wrap justify-between gap-2"><span className="font-semibold">{p.name}</span><span className="text-sm text-muted-foreground">{pr.done} of {pr.total} lessons · {pr.percent}%</span></div>
                <ProgressBar percent={pr.percent} label={`${p.name} progress`} />
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl">Activities by Collection</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {collections.map((c) => {
            const open = activities.filter((a) => a.collection === c.id && (access.premium || a.tier === "basic"));
            const done = open.filter((a) => state.completed.includes(a.id)).length;
            const percent = open.length ? Math.round((done / open.length) * 100) : 0;
            return (
              <Link key={c.id} to="/app/library" search={{ collection: c.id }} className="panel block p-4 hover:border-primary">
                <div className="mb-2 flex justify-between gap-2 text-sm"><span className="font-semibold">{c.label}</span><span className="text-muted-foreground">{done} / {open.length}</span></div>
                <ProgressBar percent={percent} label={`${c.label} progress`} />
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl">Knowledge Checks</h2>
        {quizzes.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">No knowledge checks taken yet. Each lesson ends with three questions.</p> : (
          <ul className="mt-4 divide-y rounded-xl border bg-card">
            {quizzes.map(([id, score]) => {
              const l = allLessonRefs.find((x) => x.id === id);
              return l ? <li key={id}><Link to="/app/lesson/$lessonId" params={{ lessonId: id }} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-4 py-3 text-sm hover:text-accent-text"><span className="truncate">{l.title}</span><span className="font-semibold">{score} / 3</span></Link></li> : null;
            })}
          </ul>
        )}
      </section>

      {access.premium && <p className="text-sm text-muted-foreground">30-Day Awareness Challenge: {state.days.length} of 30 days completed. <Link to="/app/resource/$resourceId" params={{ resourceId: "awareness-challenge-30" }} className="font-semibold text-accent-text underline">Open the challenge</Link></p>}
    </div>
  );
}
