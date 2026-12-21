import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Clock, Heart, ShieldAlert, Target } from "lucide-react";
import { activityImages, canOpen, collectionLabel, getActivityMeta, getLessonRef } from "@/lib/content";
import { useAccess } from "@/lib/access-context";
import { memberActions, useMemberState } from "@/lib/member-store";
import { useActivityDetail } from "@/lib/premium";
import { seo } from "@/lib/seo";
import { activityIcon } from "@/components/member/ActivityCard";
import { PremiumNotice } from "@/components/member/Bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/activity/$id")({
  head: () => ({ meta: seo("Activity — PRACTICAL SELF-DEFENSE", "Practical personal safety activity with step-by-step instructions.") }),
  component: ActivityPage,
});

function ActivityPage() {
  const { id } = Route.useParams();
  const a = getActivityMeta(id);
  const access = useAccess();
  const state = useMemberState();
  const { detail, loading } = useActivityDetail(id);
  const [choice, setChoice] = useState<number | null>(null);
  if (!a) return <p className="py-16 text-center text-muted-foreground">Activity not found. <Link to="/app/library" search={{}} className="text-accent-text underline">Back to the library</Link></p>;

  const Icon = activityIcon(a.type);\n  const imageUrl = activityImages[a.id]?.url;
  const lesson = getLessonRef(a.lessonId);
  const meta: [string, string][] = [
    ["Audience", a.audience],
    [a.week ? "Program" : "Library", collectionLabel(a.collection)],
    ...(a.week ? [["Week", `Week ${a.week}`] as [string, string]] : []),
    ["Category", a.category],
    ["Difficulty", a.level],
    ["Content type", a.type],
    ["Access", a.tier === "premium" ? "Premium" : "Basic"],
  ];
  const back = <Link to="/app/library" search={{ collection: a.collection }} className="inline-flex items-center gap-1 text-sm font-semibold text-accent-text"><ArrowLeft className="h-4 w-4" /> {collectionLabel(a.collection)}</Link>;
  const header = (
    <header>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-text"><Icon className="h-6 w-6" /></span>
        <p className="eyebrow text-accent-text">{a.type} · <span className="inline-flex items-center gap-1 align-middle"><Clock className="h-3 w-3" />{a.duration} min</span></p>
      </div>
      <h1 className="mt-4 text-2xl leading-tight sm:text-4xl">{a.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{a.summary}</p>
    </header>
  );

  // The tier is enforced before any activity record is requested or shown.
  if (!canOpen(a, access)) {
    return <div className="mx-auto max-w-3xl space-y-6">{back}{header}<PremiumNotice title="This activity is part of the Premium plan" text="Premium unlocks all 360 activities (120 per audience), the complete scenario collection and the three bonuses." /></div>;
  }
  if (!detail) return <div className="mx-auto max-w-3xl space-y-6">{back}{header}<p role="status" className="text-muted-foreground">{loading ? "Loading activity…" : "This activity could not be loaded. Check your connection and reload the page."}</p></div>;

  const done = state.completed.includes(a.id);
  const fav = state.favorites.includes(a.id);
  const picked = choice === null ? undefined : detail.scenario?.choices[choice];

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      {back}
      {header}

      <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        {meta.map(([k, v]) => <div key={k} className="rounded-lg bg-secondary p-3"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>)}
      </dl>

      <section className="panel grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-5">
        <Target className="mt-0.5 h-5 w-5 text-accent-text" />
        <div><h2 className="text-base">Learning Objective</h2><p className="mt-1 text-sm">{detail.objective}</p></div>
      </section>

      {a.status === "instructor-review-pending" && (
        <p className="rounded-lg bg-secondary p-4 text-sm text-muted-foreground">Movement practice: go slowly, stay within a comfortable range and, where possible, practise under the guidance of a qualified self-defense instructor.</p>
      )}

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="panel p-5"><h2 className="text-base">Materials</h2>{detail.materials.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{detail.materials.map((m) => <li key={m}>{m}</li>)}</ul> : <p className="mt-2 text-sm text-muted-foreground">No materials needed.</p>}</div>
        <div className="panel p-5"><h2 className="text-base">Preparation</h2><p className="mt-2 text-sm">{detail.preparation}</p></div>
      </section>

      {detail.scenario && (
        <section aria-labelledby="scenario" className="rounded-2xl bg-ink p-6 text-ink-foreground">
          <p className="eyebrow text-primary">Fictional Scenario</p>
          <p id="scenario" className="mt-3 leading-relaxed">{detail.scenario.situation}</p>
          <p className="mt-5 text-sm font-semibold">What is the safest response?</p>
          <div className="mt-3 space-y-2">
            {detail.scenario.choices.map((c, i) => (
              <button key={c.text} type="button" aria-pressed={choice === i} onClick={() => setChoice(i)}
                className={`w-full rounded-lg border p-3 text-left text-sm transition ${choice === null ? "border-ink-soft hover:border-primary" : c.safest ? "border-primary bg-ink-soft" : choice === i ? "border-gold bg-ink-soft" : "border-ink-soft opacity-60"}`}>
                {c.text}
              </button>
            ))}
          </div>
          {picked && <p role="status" className="mt-4 rounded-lg bg-ink-soft p-4 text-sm"><strong className={picked.safest ? "text-primary" : "text-gold"}>{picked.safest ? "Safest response." : "Not the safest response."}</strong> {picked.feedback}</p>}
        </section>
      )}

      <section>
        <h2 className="text-xl">Step-by-Step Instructions</h2>
        <ol className="mt-4 space-y-3">
          {detail.steps.map((s, i) => <li key={s.slice(0, 40)} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-bold text-ink-foreground">{i + 1}</span><span className="pt-0.5">{s}</span></li>)}
        </ol>
      </section>

      <section><h2 className="text-xl">Practical Application</h2><p className="mt-3">{detail.application}</p></section>

      <section className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-gold bg-card p-5">
        <ShieldAlert className="mt-0.5 h-5 w-5 text-gold" />
        <div><h2 className="text-base">Safety Reminder</h2><p className="mt-1 text-sm">{detail.safety}</p></div>
      </section>

      <section className="panel p-5"><h2 className="text-base">Completion Criteria</h2><p className="mt-2 text-sm">{detail.completion}</p></section>

      {lesson && (
        <p className="text-sm text-muted-foreground">Related lesson: <Link to="/app/lesson/$lessonId" params={{ lessonId: lesson.id }} className="font-semibold text-accent-text underline">{lesson.title}</Link> — {lesson.programName}, Week {lesson.week}</p>
      )}

      <footer className="flex flex-wrap gap-3 border-t pt-6">
        <Button size="lg" variant={done ? "secondary" : "default"} onClick={() => memberActions.toggle("completed", a.id)}><CheckCircle2 className="h-4 w-4" /> {done ? "Completed — tap to undo" : "Mark as completed"}</Button>
        <Button size="lg" variant="outline" aria-pressed={fav} onClick={() => memberActions.toggle("favorites", a.id)}><Heart className={`h-4 w-4 ${fav ? "fill-accent-text text-accent-text" : ""}`} /> {fav ? "Saved to favorites" : "Add to favorites"}</Button>
      </footer>
    </article>
  );
}
