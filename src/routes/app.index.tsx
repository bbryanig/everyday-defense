import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FolderOpen, Library, PlayCircle } from "lucide-react";
import { activities, allLessonRefs, collections, programs } from "@/lib/content";
import { useAccess } from "@/lib/access-context";
import { useMemberState } from "@/lib/member-store";
import { libraryProgress, nextLesson, programProgress } from "@/lib/progress";
import { seo } from "@/lib/seo";
import { ProgressBar } from "@/components/member/Bits";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: seo("Dashboard — PRACTICAL SELF-DEFENSE", "Continue your personal safety programs and practical activities.") }),
  component: Dashboard,
});

function Dashboard() {
  const access = useAccess();
  const state = useMemberState();
  const next = nextLesson(state);
  const first = access.name?.trim().split(" ")[0];
  const lib = libraryProgress(state, access.premium);
  const recent = state.recent.map((id) => allLessonRefs.find((l) => l.id === id)).filter((l) => !!l).slice(0, 4);
  const completed = state.lessons.map((id) => allLessonRefs.find((l) => l.id === id)).filter((l) => !!l).slice(-4).reverse();
  const started = state.lessons.length > 0 || state.recent.length > 0;

  return (
    <div className="space-y-10">
      <header>
        <p className="eyebrow text-accent-text">PRACTICAL SELF-DEFENSE</p>
        <h1 className="mt-1 text-2xl leading-tight sm:text-4xl">Welcome{started ? " back" : ""}{first ? `, ${first}` : ""}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Ready-to-use self-defense classes for instructors teaching adults, women, teens and kids, including anti-bullying for kids and teens.</p>
      </header>

      <section aria-labelledby="continue" className="rounded-2xl bg-ink p-6 text-ink-foreground sm:p-8">
        <p id="continue" className="eyebrow text-primary">Continue Learning</p>
        {next ? (
          <div className="mt-3 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <p className="text-sm text-ink-muted">{next.programName} · Week {next.week}: {next.weekTitle}</p>
              <h2 className="mt-1 text-xl sm:text-2xl">Lesson {next.number}: {next.title}</h2>
              <p className="mt-2 text-sm text-ink-muted">{started ? "Recommended next lesson, based on the lessons you have completed." : "Start with the first lesson of the Adult Personal Safety program."}</p>
            </div>
            <Link to="/app/lesson/$lessonId" params={{ lessonId: next.id }} className="btn-cta !px-6 !py-3 text-sm"><PlayCircle className="h-4 w-4" /> {started ? "Continue" : "Start"} lesson</Link>
          </div>
        ) : (
          <p className="mt-3 text-lg">You have completed all 54 lessons. Keep practising with the activity library.</p>
        )}
      </section>

      <section aria-labelledby="tools">
        <h2 id="tools" className="text-xl">Instructor Tools</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { to: "/app/videos", title: "Drill Videos — Watch & Apply", text: "Step-by-step technique guides to watch, then apply in class." },
            { to: "/app/practice-builder", title: "Quick Class Builder", text: "Build a 45, 60 or 90-minute class in minutes." },
            { to: "/app/weekly-plan", title: "My Weekly Plan", text: "Adult, women and kids programs week by week." },
            { to: "/app/plans", title: "Class Plans", text: "Ready-to-use lesson plans for every audience." },
            { to: "/app/rewards", title: "Motivation & Rewards", text: "Badges and milestones to celebrate with students." },
            { to: "/app/custom-app", title: "My Custom App", text: "Put your gym name and color on your app." },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="group panel p-6 transition hover:-translate-y-0.5 hover:border-primary">
              <h3 className="font-semibold group-hover:text-accent-text">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="programs">
        <h2 id="programs" className="text-xl">My Programs</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {programs.map((p) => {
            const pr = programProgress(p, state);
            return (
              <Link key={p.id} to="/app/program/$programId" params={{ programId: p.id }} className="group panel flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-primary">
                <span className="eyebrow text-accent-text">{p.weeks.length} Weeks · {pr.total} Lessons</span>
                <h3 className="mt-2 text-lg leading-snug group-hover:text-accent-text">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
                <div className="mt-auto pt-5">
                  <div className="mb-2 flex justify-between text-xs text-muted-foreground"><span>{pr.done} of {pr.total} lessons</span><span>{pr.percent}%</span></div>
                  <ProgressBar percent={pr.percent} label={`${p.name} progress`} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="library">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <h2 id="library" className="text-xl">My Activity Library</h2>
          <Link to="/app/library" search={{}} className="flex items-center gap-1 text-sm font-semibold text-accent-text">All activities <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">Practical Safety Library — five collections that complement the three programs.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {collections.filter((c) => c.kind === "library").map((c) => (
            <Link key={c.id} to="/app/library" search={{ collection: c.id }} className="panel grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-4 transition hover:border-primary">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-text"><Library className="h-5 w-5" /></span>
              <span><span className="block font-semibold leading-snug">{c.label}</span><span className="mt-0.5 block text-xs text-muted-foreground">{activities.filter((a) => a.collection === c.id).length} activities</span></span>
            </Link>
          ))}
          <Link to="/app/resources" className="panel grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-4 transition hover:border-primary">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-gold"><FolderOpen className="h-5 w-5" /></span>
            <span><span className="block font-semibold leading-snug">Resource Center</span><span className="mt-0.5 block text-xs text-muted-foreground">Planner, workbook and 30-day challenge</span></span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="progress" className="grid gap-4 lg:grid-cols-3">
        <div className="panel p-6">
          <h2 id="progress" className="text-lg">My Progress</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Lessons completed</dt><dd className="font-semibold">{state.lessons.length} / {allLessonRefs.length}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Activities completed</dt><dd className="font-semibold">{lib.done} / {lib.total}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Weekly challenges</dt><dd className="font-semibold">{state.challenges.length} / 18</dd></div>
          </dl>
          <Link to="/app/progress" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent-text">View full progress <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <LessonList title="Recently Accessed Lessons" empty="Lessons you open will appear here." items={recent} />
        <LessonList title="Completed Lessons" empty="No lessons completed yet." items={completed} done />
      </section>
    </div>
  );
}

function LessonList({ title, empty, items, done }: { title: string; empty: string; items: (typeof allLessonRefs)[number][]; done?: boolean }) {
  return (
    <div className="panel p-6">
      <h2 className="text-lg">{title}</h2>
      {items.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">{empty}</p> : (
        <ul className="mt-3 divide-y">
          {items.map((l) => (
            <li key={l.id}>
              <Link to="/app/lesson/$lessonId" params={{ lessonId: l.id }} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2.5 text-sm hover:text-accent-text">
                <span className="min-w-0"><span className="block truncate font-medium">{l.title}</span><span className="block truncate text-xs text-muted-foreground">{l.programName} · Week {l.week}</span></span>
                {done ? <CheckCircle2 className="h-4 w-4 text-accent-text" /> : <ArrowRight className="h-4 w-4 text-muted-foreground" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
