import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Heart, Lock } from "lucide-react";
import { getActivity, type Activity } from "@/lib/activities";
import { useAccess } from "@/lib/access-context";
import { useStoredList } from "@/lib/member-store";
import { techniqueImage } from "@/lib/technique-image";
import { ActivityTimer } from "@/components/member/ActivityTimer";
import { ActivityVideo } from "@/components/member/ActivityVideo";
import { ActivityCard } from "@/components/member/ActivityCard";
import { relatedActivities } from "@/lib/drill-videos";
import { Button } from "@/components/ui/button";
import { getPlan } from "@/lib/plans";

type PlanSearch = { plan?: string; session?: number; block?: number };

export const Route = createFileRoute("/app/activity/$id")({
  validateSearch: (search: Record<string, unknown>): PlanSearch => {
    const num = (v: unknown) => {
      const n = Number(v);
      return v !== undefined && v !== "" && Number.isInteger(n) && n >= 0 ? n : undefined;
    };
    const plan = typeof search["plan"] === "string" ? search["plan"] : undefined;
    const session = num(search["session"]);
    const block = num(search["block"]);
    return plan && session !== undefined && block !== undefined ? { plan, session, block } : {};
  },
  loader: ({ params }): Activity => {
    const a = getActivity(params.id);
    if (!a) throw notFound();
    return a;
  },
  head: ({ params }) => {
    const activity = getActivity(params.id);
    const title = `${activity?.name ?? "Kickboxing Activity"} — Kids Kickboxing`;
    const description = activity?.objective ?? "Kids Kickboxing activity instructions and safety notes.";
    const image = activity ? techniqueImage(activity).src : "";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image.startsWith("https://") ? [
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ] : []),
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
    <section className="border-t py-5 sm:py-6">
      <h2 className="text-base">{title}</h2>
      <L className={`mt-3 space-y-2 pl-5 text-sm leading-relaxed text-body ${ordered ? "list-decimal" : "list-disc"}`}>
        {items.map((s, i) => <li key={i}>{s}</li>)}
      </L>
    </section>
  );
}

function ActivityPage() {
  const a = Route.useLoaderData();
  const search = Route.useSearch();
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
        <div className="mt-6 text-left text-foreground"><SessionNav search={search} /></div>
      </div>
    );
  }

  const meta = [
    ["Category", a.category],
    ["Age Group", a.ageGroup],
    ["Skill Level", a.level],
    ["Practice Goal", a.goal],
    ["Players", "Not specified"],
    ["Duration", `${a.duration} min`],
    ["Equipment", a.equipment.join(", ") || "None"],
  ];

  return (
    <div className="space-y-6">
      <Link to="/app/library" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-accent-text">
        <ArrowLeft className="h-4 w-4" /> Library
      </Link>
      <SessionNav search={search} />
      {(() => { const img = techniqueImage(a); return (
        <figure className="overflow-hidden rounded-2xl border bg-card">
          <img src={img.src} alt={img.alt} width={1024} height={640} fetchPriority="high" decoding="async" className="aspect-[16/10] w-full object-cover sm:aspect-[16/7]" />
          <figcaption className="px-4 py-2 text-xs text-muted-foreground">Exercise example: {img.alt}</figcaption>
        </figure>
      ); })()}
      <div className="rounded-xl bg-ink p-5 text-ink-foreground sm:rounded-2xl sm:p-8">
        <div className="flex flex-wrap items-center gap-3"><p className="eyebrow text-primary">{a.category}</p><span className="rounded-full border border-ink-foreground/30 px-2 py-1 text-xs">{a.tier === "premium" ? "Premium" : "Basic"}</span></div>
        <h1 className="mt-2 text-2xl sm:text-3xl">{a.name}</h1>
        <p className="mt-3 max-w-2xl text-sm opacity-85">{a.objective}</p>
        <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
          <Button variant="secondary" onClick={() => fav.toggle(a.id)} className="min-h-11 w-full bg-ink-soft text-ink-foreground sm:w-auto">
            <Heart className={`h-4 w-4 ${fav.has(a.id) ? "fill-accent-text text-accent-text" : ""}`} />
            {fav.has(a.id) ? "Saved to Favorites" : "Add to Favorites"}
          </Button>
          <Button variant={done.has(a.id) ? "default" : "secondary"} onClick={() => done.toggle(a.id)} className={`min-h-11 w-full sm:w-auto ${done.has(a.id) ? "" : "bg-ink-soft text-ink-foreground"}`}>
            <CheckCircle2 className="h-4 w-4" /> {done.has(a.id) ? "Completed" : "Mark as Complete"}
          </Button>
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
      <section className="border-t py-5 sm:py-6">
        <h2 className="text-base">Objective</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{a.objective}</p>
      </section>
      <section className="border-t py-5 sm:py-6">
        <h2 className="text-base">Setup</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{a.setup}</p>
      </section>
      <Section title="Step-by-Step Instructions" items={a.steps} ordered />
      <div className="grid gap-6 md:grid-cols-2">
        <Section title="Coaching Tips" items={a.tips} />
        <Section title="Variations" items={a.variations} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="border-t py-5 sm:py-6">
          <h2 className="text-base">Player Organization</h2>
          <p className="mt-3 text-sm leading-relaxed text-body">{a.setup}</p>
        </section>
        <Section title="Safety Notes" items={a.safety} />
      </div>
      <section className="border-t pt-6" aria-label="Related Kickboxing Drills">
        <h2 className="text-lg">Related Kickboxing Drills</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {relatedActivities(a).map((other) => <ActivityCard key={other.id} a={other} fav={fav.has(other.id)} done={done.has(other.id)} />)}
        </div>
      </section>
      <div className="h-24" aria-hidden />
      <ActivityTimer minutes={a.duration} />
    </div>
  );
}

function SessionNav({ search }: { search: PlanSearch }) {
  const plan = search.plan ? getPlan(search.plan) : undefined;
  const session = plan && search.session !== undefined ? plan.sessions[search.session] : undefined;
  if (!plan || !session || search.session === undefined || search.block === undefined) return null;
  const s = search.session;
  const b = search.block;
  const link = (j: number) => {
    const block = session.blocks[j];
    const act = block ? getActivity(block.activity) : undefined;
    return block && act ? { block, a: act } : undefined;
  };
  const prev = link(b - 1);
  const next = link(b + 1);
  return (
    <nav aria-label="Session blocks" className="rounded-xl border bg-card p-3 sm:p-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <p className="min-w-0 truncate text-xs uppercase tracking-wide text-muted-foreground">
          Session {s + 1} · Block {b + 1} of {session.blocks.length}
        </p>
        <Link to="/app/plan/$planId" params={{ planId: plan.id }} hash={`session-${s + 1}`} className="flex min-h-11 shrink-0 items-center text-sm font-semibold text-accent-text underline">
          Back to session
        </Link>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {prev ? (
          <Link to="/app/activity/$id" params={{ id: prev.a.id }} search={{ plan: plan.id, session: s, block: b - 1 }} className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm hover:border-primary">
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="min-w-0">
              <span className="block text-xs text-muted-foreground">Previous: {prev.block.label}</span>
              <span className="block truncate font-medium">{prev.a.name}</span>
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next ? (
          <Link to="/app/activity/$id" params={{ id: next.a.id }} search={{ plan: plan.id, session: s, block: b + 1 }} className="flex min-h-11 min-w-0 items-center justify-end gap-2 rounded-lg bg-primary px-3 py-2 text-right text-sm text-primary-foreground">
            <span className="min-w-0">
              <span className="block text-xs opacity-80">Next: {next.block.label}</span>
              <span className="block truncate font-semibold">{next.a.name}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        ) : (
          <Link to="/app/plan/$planId" params={{ planId: plan.id }} hash={`session-${s + 1}`} className="flex min-h-11 items-center justify-center rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
            Session complete · Back to session
          </Link>
        )}
      </div>
    </nav>
  );
}
