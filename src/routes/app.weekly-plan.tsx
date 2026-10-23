import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Copy, Lock, Plus, Printer, RotateCcw, Trash2, X } from "lucide-react";
import { activities } from "@/lib/activities";
import { AccessContext } from "@/lib/access-context";
import { DAYS, dayIndex, defaultPlan, loadPlan, savePlan, type DayPlan, type WeeklyPlan } from "@/lib/weekly-plan";

export const Route = createFileRoute("/app/weekly-plan")({
  head: () => ({ meta: [
    { title: "My Weekly Plan — Kids Kickboxing" },
    { name: "description", content: "Build your own Kids Kickboxing weekly class plan, day by day." },
    { property: "og:title", content: "My Weekly Plan — Kids Kickboxing" },
    { property: "og:description", content: "Build your own Kids Kickboxing weekly class plan, day by day." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: WeeklyPlanPage });

const input = "w-full min-w-0 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:border-primary";

function WeeklyPlanPage() {
  const access = useContext(AccessContext);
  const [plan, setPlan] = useState<WeeklyPlan | null>(null);
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState("");
  const [custom, setCustom] = useState("");
  const [copyTo, setCopyTo] = useState("");

  useEffect(() => {
    setPlan(loadPlan());
    setSel(dayIndex(new Date().getDay()));
  }, []);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return activities.filter((a) => a.name.toLowerCase().includes(t) || a.category.toLowerCase().includes(t)).slice(0, 8);
  }, [q]);

  if (!plan) return null;
  const day = plan[sel]!;
  const update = (next: WeeklyPlan) => { setPlan(next); savePlan(next); };
  const patch = (p: Partial<DayPlan>) => update(plan.map((d, i) => (i === sel ? { ...d, ...p } : d)));
  const locked = (id: string) => activities.find((a) => a.id === id)?.tier === "premium" && !access?.premium;
  const move = (i: number, dir: -1 | 1) => {
    const items = [...day.items];
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    [items[i], items[j]] = [items[j]!, items[i]!];
    patch({ items });
  };

  return (
    <div className="print:text-black">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl min-[380px]:text-3xl">My Weekly Plan</h1>
          <p className="mt-1 text-muted-foreground">Design every day of your week exactly the way you teach. Saved on this device.</p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button onClick={() => window.print()} className="flex min-h-10 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground"><Printer className="h-4 w-4" /> Download PDF</button>
          <button onClick={() => confirm("Reset the whole week?") && update(defaultPlan())} className="flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold text-foreground"><RotateCcw className="h-4 w-4" /> Reset week</button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1 print:hidden sm:gap-2">
        {plan.map((d, i) => (
          <button key={DAYS[i]} onClick={() => setSel(i)} className={`rounded-lg border p-2 text-center text-xs font-semibold transition ${i === sel ? "border-primary bg-primary text-primary-foreground" : d.active ? "border-border bg-card text-foreground" : "border-border bg-muted text-muted-foreground"}`}>
            {DAYS[i]!.toUpperCase()}
            <span className="mt-0.5 block truncate text-[10px] font-normal opacity-80">{d.active ? d.focus || "—" : "Rest"}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-border bg-card p-4 print:hidden sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl">{DAYS[sel]}</h2>
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <input type="checkbox" checked={day.active} onChange={(e) => patch({ active: e.target.checked })} className="h-4 w-4 accent-[var(--primary)]" /> Class day
          </label>
        </div>
        {day.active ? (
          <>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <label className="text-xs font-semibold text-muted-foreground sm:col-span-3">Focus / title<input value={day.focus} onChange={(e) => patch({ focus: e.target.value })} placeholder="e.g. Kicks Drills" className={`${input} mt-1`} /></label>
              <label className="text-xs font-semibold text-muted-foreground">Class time<input type="time" value={day.time} onChange={(e) => patch({ time: e.target.value })} className={`${input} mt-1`} /></label>
              <label className="text-xs font-semibold text-muted-foreground">Duration (min)<input type="number" min={0} value={day.duration} onChange={(e) => patch({ duration: e.target.value })} className={`${input} mt-1`} /></label>
            </div>

            <h3 className="mt-5 font-semibold">Activities</h3>
            {day.items.length === 0 && <p className="mt-1 text-sm text-muted-foreground">No activities yet. Search the library or add your own below.</p>}
            <ol className="mt-2 space-y-2">
              {day.items.map((it, i) => {
                const a = it.activityId ? activities.find((x) => x.id === it.activityId) : undefined;
                return (
                  <li key={i} className="flex items-center gap-2 rounded-lg border border-border bg-secondary p-2 text-sm">
                    <span className="w-5 text-center font-bold text-accent-text">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      {a ? (
                        <Link to="/app/activity/$id" params={{ id: a.id }} className="font-semibold text-foreground hover:underline">
                          {locked(a.id) && <Lock className="mr-1 inline h-3.5 w-3.5 text-gold" />}{a.name}
                        </Link>
                      ) : <span className="font-semibold text-foreground">{it.text}</span>}
                      {a && <span className="block text-xs text-muted-foreground">{a.category} · {a.duration} min</span>}
                    </span>
                    <button aria-label="Move up" onClick={() => move(i, -1)} className="p-1 text-muted-foreground"><ArrowUp className="h-4 w-4" /></button>
                    <button aria-label="Move down" onClick={() => move(i, 1)} className="p-1 text-muted-foreground"><ArrowDown className="h-4 w-4" /></button>
                    <button aria-label="Remove" onClick={() => patch({ items: day.items.filter((_, k) => k !== i) })} className="p-1 text-muted-foreground"><X className="h-4 w-4" /></button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="relative">
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search library activities…" className={input} />
                {results.length > 0 && (
                  <ul className="absolute z-10 mt-1 max-h-64 w-full overflow-auto rounded-lg border border-border bg-card shadow-lg">
                    {results.map((a) => (
                      <li key={a.id}>
                        <button onClick={() => { patch({ items: [...day.items, { activityId: a.id }] }); setQ(""); }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-foreground hover:bg-secondary">
                          {locked(a.id) ? <Lock className="h-3.5 w-3.5 text-gold" /> : <Plus className="h-3.5 w-3.5 text-accent-text" />}
                          <span className="flex-1">{a.name}</span><span className="text-xs text-muted-foreground">{a.category}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex gap-2">
                <input value={custom} onChange={(e) => setCustom(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && custom.trim()) { patch({ items: [...day.items, { text: custom.trim() }] }); setCustom(""); } }} placeholder="Custom item (e.g. Water break)" className={input} />
                <button onClick={() => { if (custom.trim()) { patch({ items: [...day.items, { text: custom.trim() }] }); setCustom(""); } }} className="rounded-lg bg-primary px-3 text-primary-foreground" aria-label="Add custom item"><Plus className="h-4 w-4" /></button>
              </div>
            </div>

            <label className="mt-4 block text-xs font-semibold text-muted-foreground">Notes<textarea value={day.notes} onChange={(e) => patch({ notes: e.target.value })} rows={3} placeholder="Reminders, equipment, student focus…" className={`${input} mt-1`} /></label>
          </>
        ) : <p className="mt-3 text-sm text-muted-foreground">Rest day. Turn on “Class day” to plan it.</p>}

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          <select value={copyTo} onChange={(e) => setCopyTo(e.target.value)} className="rounded-lg border border-border bg-secondary px-2 py-2 text-sm text-foreground">
            <option value="">Copy to…</option>
            {DAYS.map((d, i) => i !== sel && <option key={d} value={i}>{d}</option>)}
          </select>
          <button disabled={copyTo === ""} onClick={() => { const t = Number(copyTo); update(plan.map((d, i) => (i === t ? structuredClone(day) : d))); setCopyTo(""); }} className="flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground disabled:opacity-50"><Copy className="h-4 w-4" /> Copy day</button>
          <button onClick={() => patch({ focus: "", time: "", duration: "", notes: "", items: [] })} className="flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground"><Trash2 className="h-4 w-4" /> Clear day</button>
        </div>
      </div>

      {/* Printable overview */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2">
        {plan.map((d, i) => (
          <div key={DAYS[i]} className="rounded-xl border border-border bg-card p-4 break-inside-avoid">
            <p className="eyebrow text-accent-text">{DAYS[i]}{d.active && d.time ? ` · ${d.time}` : ""}{d.active && d.duration ? ` · ${d.duration} min` : ""}</p>
            <h3 className="mt-1 font-semibold">{d.active ? d.focus || "Class" : "Rest day"}</h3>
            {d.active && d.items.length > 0 && (
              <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-sm text-foreground">
                {d.items.map((it, k) => <li key={k}>{it.activityId ? activities.find((a) => a.id === it.activityId)?.name : it.text}</li>)}
              </ol>
            )}
            {d.active && d.notes && <p className="mt-2 text-xs text-muted-foreground">{d.notes}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
