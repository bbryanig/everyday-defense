import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PREMIUM_CHECKOUT_URL } from "@/lib/checkout";
import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Heart, Info, Lock } from "lucide-react";
import { AGE_LABELS, activities, getActivity } from "@/lib/activities";
import { drillVideos } from "@/lib/drill-videos";
import { ActivityCard } from "@/components/member/ActivityCard";
import { useAccess } from "@/lib/access-context";
import { useStoredList } from "@/lib/member-store";
import { techniqueImage } from "@/lib/technique-image";
import { ActivityTimer } from "@/components/member/ActivityTimer";

export const Route = createFileRoute("/app/activity/$id")({
  loader: ({ params }) => {
    const a = getActivity(params.id);
    if (!a) throw notFound();
    return a;
  },
  component: ActivityPage,
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <p>Activity not found.</p>
      <Link to="/app/library" className="text-primary underline">Back to library</Link>
    </div>
  ),
  errorComponent: ({ error }) => <p role="alert">{(error as Error).message}</p>,
});

function Section({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) {
  const L = ordered ? "ol" : "ul";
  return (
    <section className="rounded-xl border bg-card p-4 min-[380px]:p-5 sm:p-6">
      <h2 className="text-base">{title}</h2>
      <L className={`mt-3 space-y-2 pl-5 text-sm leading-relaxed text-body ${ordered ? "list-decimal" : "list-disc"}`}>
        {items.map((s, i) => <li key={i}>{s}</li>)}
      </L>
    </section>
  );
}

function ActivityPage() {
  const a = Route.useLoaderData();
  const access = useAccess();
  const fav = useStoredList("favorites");
  const done = useStoredList("completed");
  const recent = useStoredList("recent");
  const locked = a.tier === "premium" && !access.premium;

  useEffect(() => {
    if (!locked) recent.pushRecent(a.id);
  }, [a.id, locked]); // eslint-disable-line react-hooks/exhaustive-deps

  if (locked) {
    return (
      <div className="mx-auto max-w-xl overflow-hidden rounded-2xl bg-ink text-center text-ink-foreground">
        <img src={techniqueImage(a).src} alt="" width={1024} height={768} className="aspect-[16/7] w-full object-cover opacity-40 grayscale" />
        <div className="p-6 min-[380px]:p-8 sm:p-10">
        <span className="mx-auto grid h-14 w-14 -mt-16 place-items-center rounded-full bg-red shadow-lg"><Lock className="h-6 w-6" /></span>
        <p className="eyebrow mt-4 text-ink-foreground/70">Premium Drill</p>
        <h1 className="mt-2 text-3xl">Unlock “{a.name}”</h1>
        <p className="mt-2 text-sm opacity-80">This drill is part of Everyday Defense Premium.</p>
        <ul className="mx-auto mt-5 max-w-sm space-y-1.5 text-left text-sm opacity-90">
          {["360+ ready-to-use self-defense drills", "Watch & Apply technique guides", "All training categories, fully unlocked", "Every ready-made class plan", "Complete Weekly Plan and student tracking"].map((t) => <li key={t} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-ink-foreground" />{t}</li>)}
        </ul>
        <a href={PREMIUM_CHECKOUT_URL} target="_blank" rel="noreferrer" className="btn-cta mt-6 w-full !bg-red !px-4 text-sm sm:w-auto">Upgrade to Premium</a>
        <Link to="/app/library" search={{}} className="mt-4 block text-xs underline opacity-70">Back to the library</Link>
        </div>
      </div>
    );
  }

  const meta = [
    ["Category", a.category],
    ["Age Group", AGE_LABELS[a.ageGroup] ?? a.ageGroup],
    ["Skill Level", a.level],
    ["Class Goal", a.goal],
    ["Students", `${a.studentsMin}–${a.studentsMax}`],
    ["Duration", `${a.duration} min`],
    ["Equipment", a.equipment.join(", ") || "None"],
  ];

  return (
    <div className="space-y-6">
      <Link to="/app/library" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Library
      </Link>
      {(() => { const img = techniqueImage(a); return (
        <figure className="overflow-hidden rounded-2xl border bg-card">
          <img src={img.src} alt={img.alt} width={1024} height={640} className="aspect-[16/10] w-full object-cover sm:aspect-[16/7]" />
          
        </figure>
      ); })()}
      <div className="rounded-xl bg-ink p-5 text-ink-foreground sm:rounded-2xl sm:p-8">
        <p className="eyebrow flex items-center gap-2 text-ink-foreground/80">{a.category}<span className={`rounded-full px-2 py-0.5 text-[10px] tracking-wide ${a.tier === "premium" ? "bg-red" : "bg-ink-soft"}`}>{a.tier === "premium" ? "Premium" : "Basic"}</span></p>
        <h1 className="mt-2 text-2xl sm:text-3xl">{a.name}</h1>
        <p className="mt-3 max-w-2xl text-sm opacity-85">{a.objective}</p>
        <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
          <button onClick={() => fav.toggle(a.id)} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink-soft px-4 py-2 text-sm sm:w-auto">
            <Heart className={`h-4 w-4 ${fav.has(a.id) ? "fill-red text-red" : ""}`} />
            {fav.has(a.id) ? "Saved to Favorites" : "Add to Favorites"}
          </button>
          <button onClick={() => done.toggle(a.id)} className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm sm:w-auto ${done.has(a.id) ? "border border-border/40 bg-primary text-primary-foreground" : "bg-ink-soft text-ink-foreground"}`}>
            <CheckCircle2 className="h-4 w-4" /> {done.has(a.id) ? "Completed" : "Mark as Complete"}
          </button>
        </div>
      </div>


      <dl className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3">
        {meta.map(([k, v]) => (
          <div key={k} className="rounded-xl border bg-card p-4">
            <dt className="eyebrow text-muted-foreground !text-[0.65rem]">{k}</dt>
            <dd className="mt-1 break-words text-sm font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      <ActivityVideo id={a.id} category={a.category} premium={access.premium} />
      <section className="rounded-xl border bg-card p-4 min-[380px]:p-5 sm:p-6">
        <h2 className="text-base">Objective</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{a.objective}</p>
      </section>
      <section className="rounded-xl border bg-card p-4 min-[380px]:p-5 sm:p-6">
        <h2 className="text-base">Setup</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{a.setup}</p>
      </section>
      <Section title="Step-by-Step Instructions" items={a.steps} ordered />
      <div className="grid gap-6 md:grid-cols-2">
        <Section title="Instructor Tips" items={a.tips} />
        <section className="rounded-xl border bg-card p-4 min-[380px]:p-5 sm:p-6">
          <h2 className="text-base">Variations</h2>
          <p className="mt-3 text-sm leading-relaxed text-body"><span className="font-semibold text-field">Easier: </span>{a.easier}</p>
          <p className="mt-2 text-sm leading-relaxed text-body"><span className="font-semibold text-red">Harder: </span>{a.harder}</p>
        </section>
      </div>
      <section className="rounded-xl border bg-card p-4 min-[380px]:p-5 sm:p-6">
        <h2 className="text-base">Class Organization</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{a.organization}</p>
      </section>
      <Section title="Safety Notes" items={a.safety} />
      <RelatedActivities id={a.id} category={a.category} premium={access.premium} />
      <div className="h-24" aria-hidden />
      <ActivityTimer minutes={a.duration} />
    </div>
  );
}

function ActivityVideo({ id, category, premium }: { id: string; category: string; premium: boolean }) {
  const pool = drillVideos.filter((v) => premium || v.tier === "basic");
  const video = pool.find((v) => v.relatedActivityId === id) ?? pool.find((v) => activities.find((x) => x.id === v.relatedActivityId)?.category === category);
  if (!video) return null;
  return (
    <section className="overflow-hidden rounded-xl border bg-card">
      <div className="relative aspect-video bg-ink">
        <iframe
          src={video.embedUrl}
          title={`${video.activityName} — Watch & Apply: ${video.title}`}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="p-4">
        <p className="eyebrow text-red">Watch & Apply Technique Guide</p>
        <p className="mt-1 text-sm font-semibold">{video.activityName}</p>
        <p className="text-xs text-muted-foreground">{video.title} · {video.duration} min drill · {video.level}</p>
        <p className="mt-3 flex gap-2 rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-body"><Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>Watch the guide here, then follow the step-by-step instructions below and apply it slowly with a partner.</span></p>
      </div>
    </section>
  );
}

function RelatedActivities({ id, category, premium }: { id: string; category: string; premium: boolean }) {
  const list = activities.filter((x) => x.category === category && x.id !== id).slice(0, 3);
  if (!list.length) return null;
  return (
    <section>
      <h2 className="mb-3 text-lg">Related Activities</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {list.map((x) => <ActivityCard key={x.id} a={x} locked={x.tier === "premium" && !premium} />)}
      </div>
    </section>
  );
}
