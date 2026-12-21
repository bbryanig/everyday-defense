import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Search } from "lucide-react";
import { activities, audiences, categories, collections, levels, types } from "@/lib/content";
import { useAccess } from "@/lib/access-context";
import { seo } from "@/lib/seo";
import { ActivityCard } from "@/components/member/ActivityCard";
import { PageHeader, PremiumNotice } from "@/components/member/Bits";
import { Button } from "@/components/ui/button";

const text = z.string().optional().catch(undefined);
const schema = z.object({ q: text, collection: text, audience: text, category: text, week: text, level: text, type: text, tier: text });
type Key = keyof z.infer<typeof schema>;

export const Route = createFileRoute("/app/library")({
  head: () => ({ meta: seo("Drills & Activities — PRACTICAL SELF-DEFENSE", "Search and filter practical personal safety activities by program, audience, category and more.") }),
  validateSearch: (search: Record<string, unknown>) => schema.parse(search),
  component: LibraryPage,
});

function LibraryPage() {
  const raw = Route.useSearch();
  const s = { q: "", collection: "", audience: "", category: "", week: "", level: "", type: "", tier: "", ...Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== undefined)) } as Record<Key, string>;
  const navigate = useNavigate({ from: "/app/library" });
  const access = useAccess();
  const set = (k: Key, v: string) => navigate({ search: (p) => ({ ...p, [k]: v || undefined }), replace: true, resetScroll: false });

  const [shown, setShown] = useState(30);
  const filterKey = JSON.stringify(s);
  useEffect(() => setShown(30), [filterKey]);

  const q = s.q.trim().toLowerCase();
  const list = activities.filter(
    (a) =>
      (!q || `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(q)) &&
      (!s.collection || a.collection === s.collection) &&
      (!s.audience || a.audience === s.audience) &&
      (!s.category || a.category === s.category) &&
      (!s.week || String(a.week) === s.week) &&
      (!s.level || a.level === s.level) &&
      (!s.type || a.type === s.type) &&
      (!s.tier || a.tier === s.tier),
  );
  const active = Object.values(s).some(Boolean);

  const selects: [Key, string, { value: string; label: string }[]][] = [
    ["audience", "All audiences", audiences.map((v) => ({ value: v, label: v }))],
    ["category", "All categories", categories.map((v) => ({ value: v, label: v }))],
    ["week", "Any week", Array.from({ length: 8 }, (_, i) => ({ value: String(i + 1), label: `Week ${i + 1}` }))],
    ["level", "Any difficulty", levels.map((v) => ({ value: v, label: v }))],
    ["type", "All content types", types.map((v) => ({ value: v, label: v }))],
    ["tier", "Basic & Premium", [{ value: "basic", label: "Basic" }, { value: "premium", label: "Premium" }]],
  ];

  return (
    <div>
      <PageHeader eyebrow="Drills & Activities" title="Drills & Activities">Search {activities.length} drills and activities for adults, women, teens and kids, including anti-bullying for kids and teens. Basic includes 170+, Premium the complete 360+.</PageHeader>

      <form role="search" className="relative mt-6" onSubmit={(e) => e.preventDefault()}>
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <input type="search" aria-label="Search activities" enterKeyHint="search" value={s.q} onChange={(e) => set("q", e.target.value)} placeholder="Search activities…" className="w-full rounded-lg border bg-card py-2.5 pl-9 pr-3 text-sm outline-hidden focus:border-primary" />
      </form>

      <div className="-mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Program or collection">
        {[{ id: "", label: "All" }, ...collections].map((c) => (
          <Button key={c.id || "all"} variant="outline" size="sm" aria-pressed={s.collection === c.id} onClick={() => set("collection", c.id)}
            className={`h-9 shrink-0 snap-start rounded-full px-3 text-xs font-semibold ${s.collection === c.id ? "border-primary bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" : "bg-card hover:border-primary"}`}>
            {c.label}
          </Button>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {selects.map(([k, label, opts]) => (
          <select key={k} aria-label={label} value={s[k]} onChange={(e) => set(k, e.target.value)} className="min-w-0 rounded-lg border bg-card px-3 py-2.5 text-sm">
            <option value="">{label}</option>
            {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        ))}
      </div>

      {!access.premium && <div className="mt-6"><PremiumNotice title="Unlock the complete 360-activity library" text="Basic includes 240 activities (80 per audience). Premium unlocks all 360 (120 per audience) and the three bonuses." /></div>}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p id="activities">{list.length} {list.length === 1 ? "activity" : "activities"}</p>
        {active && <Button variant="ghost" size="sm" onClick={() => navigate({ search: {}, replace: true, resetScroll: false })}>Clear filters</Button>}
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, shown).map((a) => <ActivityCard key={a.id} a={a} />)}
      </div>
      {list.length > shown && <div className="mt-6 text-center"><Button variant="outline" onClick={() => setShown((n) => n + 30)}>Show more activities</Button></div>}
      {list.length === 0 && <p className="mt-10 text-center text-muted-foreground">No activities match these filters.</p>}
    </div>
  );
}
