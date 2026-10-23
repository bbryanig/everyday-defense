import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, CheckCircle2, Heart, Lock } from "lucide-react";
import { getActivity, type Activity } from "@/lib/activities";
import { useAccess } from "@/lib/access-context";
import { useStoredList } from "@/lib/member-store";
import { techniqueImage } from "@/lib/technique-image";
import { ActivityTimer } from "@/components/member/ActivityTimer";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/activity/$id")({
  loader: ({ params }): Activity => {
    const a = getActivity(params.id);
    if (!a) throw notFound();
    return a;
  },
  head: ({ params }) => {
    const activity = getActivity(params.id);
    const title = `${activity?.name ?? "Kickboxing Activity"} — Kids Kickboxing`;
    const description = activity?.objective ?? "Kids Kickboxing activity instructions and safety notes.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: ActivityPage,
  notFoundComponent: () => (
    <div className="py-20 text-center">
      <p>Activity not found.</p>
      <Link to="/app/library" className="text-accent-text underline">Back to library</Link>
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
      <div className="mx-auto max-w-lg rounded-xl bg-ink p-6 text-center text-ink-foreground min-[380px]:p-8 sm:rounded-2xl sm:p-10">
        <Lock className="mx-auto h-10 w-10 text-accent-text" />
        <h1 className="mt-4 text-2xl">Unlock the Complete Kids Kickboxing Library</h1>
        <p className="mt-2 text-sm opacity-80">“{a.name}” is part of the Premium Plan.</p>
        <p className="mt-2 text-sm opacity-80">Upgrade to Premium to unlock 150+ extra drills and games.</p>
        <Button asChild className="mt-6"><a href="https://pay.hotmart.com/I108064159Q?off=wljvxlh2&checkoutMode=10" target="_blank" rel="noreferrer">Upgrade to Premium</a></Button>
        <Link to="/app/library" className="mt-4 block text-sm underline">Back to library</Link>
      </div>
    );
  }

  const meta = [
    ["Category", a.category],
    ["Age Group", a.ageGroup],
    ["Skill Level", a.level],
    ["Class Goal", a.goal],
    ["Duration", `${a.duration} min`],
    ["Equipment", a.equipment.join(", ") || "None"],
  ];

  return (
    <div className="space-y-6">
      <Link to="/app/library" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-accent-text">
        <ArrowLeft className="h-4 w-4" /> Library
      </Link>
      {(() => { const img = techniqueImage(a); return (
        <figure className="overflow-hidden rounded-2xl border bg-card">
          <img src={img.src} alt={img.alt} width={1024} height={640} className="aspect-[16/10] w-full object-cover sm:aspect-[16/7]" />
          <figcaption className="px-4 py-2 text-xs text-muted-foreground">Exercise example: {img.alt}</figcaption>
        </figure>
      ); })()}
      <div className="rounded-xl bg-ink p-5 text-ink-foreground sm:rounded-2xl sm:p-8">
        <p className="eyebrow text-accent-text">{a.category}</p>
        <h1 className="mt-2 text-2xl sm:text-3xl">{a.name}</h1>
        <p className="mt-3 max-w-2xl text-sm opacity-85">{a.objective}</p>
        <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
          <button onClick={() => fav.toggle(a.id)} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink-soft px-4 py-2 text-sm sm:w-auto">
            <Heart className={`h-4 w-4 ${fav.has(a.id) ? "fill-accent-text text-accent-text" : ""}`} />
            {fav.has(a.id) ? "Saved to Favorites" : "Add to Favorites"}
          </button>
          <button onClick={() => done.toggle(a.id)} className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm sm:w-auto ${done.has(a.id) ? "bg-primary text-accent-text-foreground" : "bg-ink-soft text-ink-foreground"}`}>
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

      <section className="rounded-xl border bg-card p-4 min-[380px]:p-5 sm:p-6">
        <h2 className="text-base">Setup</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{a.setup}</p>
      </section>
      <Section title="Step-by-Step Instructions" items={a.steps} ordered />
      <div className="grid gap-6 md:grid-cols-2">
        <Section title="Coaching Tips" items={a.tips} />
        <Section title="Variations" items={a.variations} />
      </div>
      <Section title="Safety Notes" items={a.safety} />
      <div className="h-24" aria-hidden />
      <ActivityTimer minutes={a.duration} />
    </div>
  );
}
