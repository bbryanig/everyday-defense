import { createFileRoute, useLocation, useNavigate } from "@tanstack/react-router";
import { PREMIUM_CHECKOUT_URL } from "@/lib/checkout";
import { useEffect } from "react";
import { z } from "zod";
import { Search } from "lucide-react";
import { AGE_LABELS, CLASS_DEFENSE_CATEGORIES, activities, ageGroups, categories, durations, equipmentOf, equipmentOptions, goals, levels } from "@/lib/activities";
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

  const q = s.q.toLowerCase();
  const dur = durations.find((d) => d.id === s.duration);
  const list = activities.filter(
    (a) =>
      (!q || a.name.toLowerCase().includes(q) || a.objective.toLowerCase().includes(q)) &&
      (!s.category || a.category === s.category || (s.category === "Class Defense" && CLASS_DEFENSE_CATEGORIES.includes(a.category))) &&
      (!s.age || a.ageGroup === s.age || a.ageGroup === "All Ages") &&
      (!s.level || a.level === s.level) &&
      (!s.goal || a.tier === s.goal) &&
      (!dur || dur.test(a.duration)) &&
      (!s.equipment || equipmentOf(a).some((e) => e.startsWith(s.equipment))),
  );

  const selects: [keyof typeof s, string, string[] | { id: string; label: string }[]][] = [
    ["level", "Level", levels],
    ["age", "Audience", ageGroups.map((g) => ({ id: g, label: AGE_LABELS[g] ?? g }))],
    ["goal", "Access", [{id:"basic",label:"Basic"},{id:"premium",label:"Premium"}]],
    ["equipment", "Equipment", equipmentOptions],
    ["duration", "Duration", durations],
  ];

  return (
    <div>
      <section className="rounded-xl bg-ink p-6 text-ink-foreground sm:p-8"><p className="eyebrow text-red">Drills & Activities</p><h1 className="mt-2 text-3xl sm:text-4xl">Self-Defense Drill Library</h1><p className="mt-2 max-w-2xl text-sm opacity-85">360 MMA, Krav Maga and self-defense drills for instructors teaching adults, women, teens and kids — warm-ups, stance and footwork, strikes, kicks and knees, grab/choke/bear hug escapes, ground defense, partner pad rounds, real scenarios and anti-bullying for kids and teens. Basic 170+, Premium complete 360+.</p></section>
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
          placeholder="Search ALL DRILLS…"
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
            <p className="font-display text-lg font-extrabold uppercase">Unlock the Complete 360+ Self-Defense Library</p>
            <p className="text-sm opacity-80">Drills with a lock and a red Premium label are part of Premium — complete 360+ collection, Watch & Apply guides and all bonuses.</p>
          </div>
          <a href={PREMIUM_CHECKOUT_URL} target="_blank" rel="noreferrer" className="btn-cta w-full !px-5 !py-2.5 text-sm sm:w-auto">Upgrade to Premium</a>
        </div>
      )}
      <p id="activities" className="mt-6 scroll-mt-20 text-sm text-muted-foreground">ALL DRILLS · {list.length} drills</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => <ActivityCard key={a.id} a={a} fav={fav.has(a.id)} done={done.has(a.id)} locked={a.tier === "premium" && !access.premium} />)}
      </div>
      {list.length === 0 && <p className="mt-8 text-center text-muted-foreground">No activities match these filters.</p>}
    </div>
  );
}
