import { createFileRoute, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Search } from "lucide-react";
import { activities, ageGroups, categories, durations, equipmentOf, equipmentOptions, goals, levels } from "@/lib/activities";
import { useStoredList } from "@/lib/member-store";
import { useAccess } from "@/lib/access-context";
import { ActivityCard } from "@/components/member/ActivityCard";
import { CategoryTiles } from "@/components/member/CategoryTiles";
import { Button } from "@/components/ui/button";

const schema = z.object({
  q: z.string().optional().catch(undefined),
  category: z.string().optional().catch(undefined),
  age: z.string().optional().catch(undefined),
  level: z.string().optional().catch(undefined),
  goal: z.string().optional().catch(undefined),
  duration: z.string().optional().catch(undefined),
  equipment: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/app/library")({
  head: () => ({ meta: [
    { title: "Activity Library — Kids Kickboxing" },
    { name: "description", content: "Browse 338 Kids Kickboxing drills, games and class activities." },
    { property: "og:title", content: "Activity Library — Kids Kickboxing" },
    { property: "og:description", content: "Browse 338 Kids Kickboxing drills, games and class activities." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  validateSearch: (search: Record<string, unknown>) => schema.parse(search),
  component: LibraryPage,
});

function LibraryPage() {
  const raw = Route.useSearch();
  const s = { q: "", category: "", age: "", level: "", goal: "", duration: "", equipment: "", ...Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== undefined)) } as Record<"q" | "category" | "age" | "level" | "goal" | "duration" | "equipment", string>;
  const navigate = useNavigate({ from: "/app/library" });
  const access = useAccess();
  const fav = useStoredList("favorites");
  const done = useStoredList("completed");
  const set = (k: keyof typeof s, v: string) => navigate({ search: (p) => ({ ...p, [k]: v || undefined }), replace: true, resetScroll: false });
  const { hash } = useLocation();


  useEffect(() => {
    if (hash !== "activities") return;
    const t = window.setTimeout(() => {
      document.getElementById("activities")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => window.clearTimeout(t);
  }, [hash, s.category]);

  const [shown, setShown] = useState(36);
  const filterKey = JSON.stringify(s);
  useEffect(() => setShown(36), [filterKey]);
  const q = s.q.toLowerCase();
  const dur = durations.find((d) => d.id === s.duration);
  const list = activities.filter(
    (a) =>
      (!q || a.name.toLowerCase().includes(q) || a.objective.toLowerCase().includes(q)) &&
      (!s.category || a.category === s.category) &&
      (!s.age || a.ageGroup === s.age || a.ageGroup === "All Ages") &&
      (!s.level || a.level === s.level) &&
      (!s.goal || a.goal === s.goal) &&
      (!dur || dur.test(a.duration)) &&
      (!s.equipment || equipmentOf(a).some((e) => e.startsWith(s.equipment))),
  );

  const selects: [keyof typeof s, string, string[] | { id: string; label: string }[]][] = [
    ["age", "All ages", ageGroups],
    ["level", "All levels", levels],
    ["goal", "All class goals", goals],
    ["duration", "Any duration", durations],
    ["equipment", "Any equipment", equipmentOptions],
  ];

  return (
    <div>
      <h1 className="text-2xl leading-tight min-[380px]:text-3xl">Drills & Activities Library</h1>
      <p className="mt-1 text-muted-foreground">Browse by category or filter to find the perfect activity for your next class.</p>
      <div className="mt-6"><CategoryTiles active={s.category} /></div>

      <form
        role="search"
        className="relative mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.blur();
          setTimeout(() => {
            document.getElementById("activities")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 50);
        }}
      >
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <input
          type="search"
          enterKeyHint="search"
          value={s.q}
          onChange={(e) => set("q", e.target.value)}
          placeholder="Search activities…"
          className="w-full rounded-lg border bg-card py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary"
        />
      </form>

      <div className="-mx-3 mt-4 flex snap-x gap-2 overflow-x-auto px-3 pb-2 min-[380px]:mx-0 min-[380px]:px-0">
        {["", ...categories].map((c) => (
          <Button
            key={c || "all"}
            variant="outline"
            size="sm"
            onClick={() => set("category", c)}
            className={`h-9 shrink-0 snap-start rounded-full px-3 text-xs font-semibold ${s.category === c ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "bg-card hover:border-primary"}`}
          >
            {c || "All Activities"}
          </Button>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {selects.map(([k, label, opts]) => (
          <select key={k} value={s[k]} onChange={(e) => set(k, e.target.value)} className="min-w-0 rounded-lg border bg-card px-3 py-2.5 text-sm">
            <option value="">{label}</option>
            {opts.map((o) => typeof o === "string" ? <option key={o} value={o}>{o}</option> : <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        ))}
      </div>

      {!access.premium && (
        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 rounded-xl bg-ink p-5 text-ink-foreground sm:flex-row sm:items-center">
          <div>
            <p className="font-display uppercase">Unlock the Complete Kids Kickboxing Library</p>
            <p className="text-sm opacity-80">Activities with a lock are part of the Premium Plan.</p>
          </div>
          <a href="https://pay.hotmart.com/I108064159Q?off=wljvxlh2&checkoutMode=10" target="_blank" rel="noreferrer" className="btn-cta w-full !px-5 !py-2.5 text-sm sm:w-auto">Upgrade to Premium</a>
        </div>
      )}
      <p id="activities" className="mt-6 scroll-mt-20 text-sm text-muted-foreground">{list.length} activities</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, shown).map((a) => <ActivityCard key={a.id} a={a} fav={fav.has(a.id)} done={done.has(a.id)} locked={a.tier === "premium" && !access.premium} />)}
      </div>
      {list.length > shown && <div className="mt-6 text-center"><button type="button" onClick={() => setShown((n) => n + 36)} className="btn-cta !px-6 !py-2.5 text-sm">Show more activities</button></div>}
      {list.length === 0 && <p className="mt-8 text-center text-muted-foreground">No activities match these filters.</p>}
    </div>
  );
}
