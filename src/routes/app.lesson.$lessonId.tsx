import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, ShieldAlert, Target } from "lucide-react";
import { allLessonRefs, getLessonRef, lessonActivities } from "@/lib/content";
import { getLesson } from "@/lib/lessons";
import { memberActions, useMemberState } from "@/lib/member-store";
import { seo } from "@/lib/seo";
import { ActivityCard } from "@/components/member/ActivityCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/lesson/$lessonId")({
  head: () => ({ meta: seo("Lesson — PRACTICAL SELF-DEFENSE", "Personal safety lesson with examples, a guided activity and a knowledge check.") }),
  component: LessonPage,
});

function LessonPage() {
  const { lessonId } = Route.useParams();
  const lesson = getLesson(lessonId);
  const ref = getLessonRef(lessonId);
  const state = useMemberState();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setAnswers({});
    setChecked(false);
    if (getLessonRef(lessonId)) memberActions.pushRecent(lessonId);
    window.scrollTo({ top: 0 });
  }, [lessonId]);

  if (!lesson || !ref) return <p className="py-16 text-center text-muted-foreground">Lesson not found. <Link to="/app" className="text-accent-text underline">Back to dashboard</Link></p>;

  const siblings = allLessonRefs.filter((l) => l.program === ref.program);
  const at = siblings.findIndex((l) => l.id === lessonId);
  const prev = siblings[at - 1];
  const next = siblings[at + 1];
  const done = state.lessons.includes(lessonId);
  const score = lesson.quiz.filter((q, i) => answers[i] === q.answer).length;
  const best = state.quiz[lessonId];
  const related = lessonActivities(lessonId);

  const check = () => {
    setChecked(true);
    memberActions.setQuiz(lessonId, score);
  };

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <Link to="/app/program/$programId/week/$week" params={{ programId: ref.program, week: String(ref.week) }} className="inline-flex items-center gap-1 text-sm font-semibold text-accent-text"><ArrowLeft className="h-4 w-4" /> Week {ref.week}: {ref.weekTitle}</Link>
      <header>
        <p className="eyebrow text-accent-text">{ref.programName}</p>
        <p className="mt-2 text-sm text-muted-foreground">Week {ref.week} · {ref.weekTitle} · Lesson {lesson.number} of 3</p>
        <h1 className="mt-1 text-2xl leading-tight sm:text-4xl">{lesson.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{lesson.intro}</p>
      </header>

      <section className="panel grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-5">
        <Target className="mt-0.5 h-5 w-5 text-accent-text" />
        <div><h2 className="text-base">Learning Objective</h2><p className="mt-1 text-sm">{lesson.objective}</p></div>
      </section>

      <section className="panel p-5">\n        <p className="eyebrow text-accent-text">Video lesson</p>\n        <h2 className="mt-2 text-lg">Instructional video not yet produced</h2>\n        <p className="mt-2 text-sm text-muted-foreground">{lesson.videoNote ?? "No verified video has been supplied for this lesson."}</p>\n      </section>\n\n      <section className="space-y-4 leading-relaxed">
        {lesson.explanation.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
      </section>

      <section>
        <h2 className="text-xl">Key Concepts</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {lesson.concepts.map((c) => <div key={c.term} className="panel p-4"><dt className="font-display font-semibold">{c.term}</dt><dd className="mt-1 text-sm text-muted-foreground">{c.definition}</dd></div>)}
        </dl>
      </section>

      <section>
        <h2 className="text-xl">Practical Examples</h2>
        <ul className="mt-4 space-y-3">
          {lesson.examples.map((e) => <li key={e.slice(0, 40)} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl bg-secondary p-4 text-sm"><Lightbulb className="mt-0.5 h-4 w-4 text-accent-text" />{e}</li>)}
        </ul>
      </section>

      <section className="rounded-2xl bg-ink p-6 text-ink-foreground">
        <p className="eyebrow text-primary">Guided Activity</p>
        <h2 className="mt-2 text-xl">{lesson.guidedActivity.title}</h2>
        <ol className="mt-4 space-y-2.5 text-sm">
          {lesson.guidedActivity.steps.map((s, i) => <li key={s.slice(0, 40)} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-ink-soft text-xs font-bold text-primary">{i + 1}</span>{s}</li>)}
        </ol>
      </section>

      <section className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-gold bg-card p-5">
        <ShieldAlert className="mt-0.5 h-5 w-5 text-gold" />
        <div><h2 className="text-base">Safety Reminder</h2><p className="mt-1 text-sm">{lesson.safety}</p></div>
      </section>

      <section>
        <h2 className="text-xl">Key Takeaways</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {lesson.takeaways.map((t) => <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 text-accent-text" />{t}</li>)}
        </ul>
      </section>

      <section aria-labelledby="quiz" className="panel p-6">
        <h2 id="quiz" className="text-xl">Knowledge Check</h2>
        <p className="mt-1 text-sm text-muted-foreground">Three questions. {best !== undefined && `Your best score: ${best} of 3.`}</p>
        <div className="mt-5 space-y-6">
          {lesson.quiz.map((q, qi) => (
            <fieldset key={q.question}>
              <legend className="font-semibold">{qi + 1}. {q.question}</legend>
              <div className="mt-3 space-y-2">
                {q.options.map((o, oi) => {
                  const picked = answers[qi] === oi;
                  const tone = !checked ? (picked ? "border-primary bg-accent" : "hover:border-primary") : oi === q.answer ? "border-primary bg-accent" : picked ? "border-destructive" : "opacity-70";
                  return (
                    <label key={o} className={`grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-lg border p-3 text-sm ${tone}`}>
                      <input type="radio" name={`q${qi}`} className="mt-1 accent-(--primary)" checked={picked} disabled={checked} onChange={() => setAnswers((a) => ({ ...a, [qi]: oi }))} />
                      <span>{o}</span>
                    </label>
                  );
                })}
              </div>
              {checked && <p role="status" className="mt-2 text-sm text-muted-foreground"><strong className="text-foreground">{answers[qi] === q.answer ? "Correct." : "Not quite."}</strong> {q.explanation}</p>}
            </fieldset>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {!checked ? (
            <Button onClick={check} disabled={Object.keys(answers).length < lesson.quiz.length}>Check answers</Button>
          ) : (
            <>
              <p className="font-semibold">You scored {score} of 3.</p>
              <Button variant="outline" onClick={() => { setAnswers({}); setChecked(false); }}>Try again</Button>
            </>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section>
          <h2 className="text-xl">Related Practical Activities</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">{related.map((a) => <ActivityCard key={a.id} a={a} />)}</div>
        </section>
      )}

      <footer className="space-y-4 border-t pt-6">
        <Button size="lg" variant={done ? "secondary" : "default"} onClick={() => memberActions.toggle("lessons", lessonId)} className="w-full sm:w-auto">
          <CheckCircle2 className="h-4 w-4" /> {done ? "Completed — tap to undo" : "Mark as completed"}
        </Button>
        <nav aria-label="Lesson navigation" className="grid gap-3 sm:grid-cols-2">
          {prev ? <Link to="/app/lesson/$lessonId" params={{ lessonId: prev.id }} className="panel grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 p-4 hover:border-primary"><ArrowLeft className="h-4 w-4" /><span className="min-w-0"><span className="block text-xs text-muted-foreground">Previous lesson</span><span className="block truncate font-semibold">{prev.title}</span></span></Link> : <span />}
          {next ? <Link to="/app/lesson/$lessonId" params={{ lessonId: next.id }} className="panel grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 text-right hover:border-primary"><span className="min-w-0"><span className="block text-xs text-muted-foreground">Next lesson</span><span className="block truncate font-semibold">{next.title}</span></span><ArrowRight className="h-4 w-4" /></Link> : <Link to="/app/program/$programId" params={{ programId: ref.program }} className="panel p-4 text-right font-semibold hover:border-primary">Back to program overview</Link>}
        </nav>
      </footer>
    </article>
  );
}
