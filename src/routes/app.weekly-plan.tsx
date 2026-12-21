import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUp, CalendarDays, Copy, Plus, Printer, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAccess } from "@/lib/access-context";
import { memberHead } from "@/lib/member-head";
import { copyPlanDay, emptyDay, emptyWeek, movePlanItem, useWeeklyPlan, weeklyPlanActivities, WEEK_DAYS, type DayPlan, type WeekDay } from "@/lib/weekly-plan";

export const Route = createFileRoute("/app/weekly-plan")({
  head: () => memberHead("Instructor Weekly Plan", "Your seven-day self-defense class schedule, drill selections and class notes."),
  component: WeeklyPlanPage,
});

const field = "w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

function WeeklyPlanPage() {
  const access = useAccess();
  const { plan, save, ready, error } = useWeeklyPlan(access.email);
  const [selected, setSelected] = useState<WeekDay>("Monday");
  const [picker, setPicker] = useState(false);
  const [search, setSearch] = useState("");
  const [custom, setCustom] = useState("");
  const [copyTo, setCopyTo] = useState<WeekDay>("Tuesday");
  const [confirm, setConfirm] = useState<"day" | "week" | null>(null);
  const current = plan[selected];
  const update = (patch: Partial<DayPlan>) => save({ ...plan, [selected]: { ...current, ...patch } });
  const add = (title: string, activityId?: string) => {
    update({ items: [...current.items, { id: crypto.randomUUID(), title, ...(activityId ? { activityId } : {}) }] });
  };
  const matches = weeklyPlanActivities(access.premium, search);
  if (!ready) return <p className="py-8 text-muted-foreground">Loading your weekly plan…</p>;

  return (
    <div className="weekly-planner space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div><p className="text-xs font-semibold uppercase text-accent-text">Instructor tools</p><h1 className="mt-1 text-2xl sm:text-3xl">My Weekly Class Plan</h1></div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button variant="outline" onClick={() => window.print()}><Printer />Print / Save as PDF</Button>
          <Button variant="ghost" onClick={() => setConfirm("week")}><Trash2 />Reset week</Button>
        </div>
      </header>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 print:hidden" role="tablist" aria-label="Days of the week">
        {WEEK_DAYS.map((day) => <Button key={day} role="tab" aria-selected={selected === day} variant={selected === day ? "default" : "outline"} className="h-auto flex-col gap-1 px-1 py-3" onClick={() => setSelected(day)}><span>{day.slice(0, 3)}</span><span className="text-[10px] opacity-75">{plan[day].rest ? "Off" : `${plan[day].duration} min`}</span></Button>)}
      </div>
      <section className="space-y-5 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <h2 className="flex items-center gap-2 text-xl"><CalendarDays className="h-5 w-5 text-accent-text" />{selected}</h2>
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={current.rest} onChange={(event) => update({ rest: event.target.checked })} className="h-4 w-4 accent-primary" />No class</label>
        </div>
        {current.rest ? <p className="py-6 text-muted-foreground">Rest day - No class activities scheduled</p> : <>
          <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
            <label className="space-y-1 text-sm font-semibold"><span>Class focus / theme</span><input className={field} value={current.title} onChange={(event) => update({ title: event.target.value })} maxLength={180} placeholder="e.g. Infield Fundamentals & Cutoffs" /></label>
            <label className="space-y-1 text-sm font-semibold"><span>Start time</span><input type="time" className={field} value={current.time} onChange={(event) => update({ time: event.target.value })} /></label>
            <label className="space-y-1 text-sm font-semibold"><span>Duration (minutes)</span><input type="number" min={1} max={240} className={field} value={current.duration} onChange={(event) => update({ duration: Number(event.target.value) || 1 })} /></label>
          </div>
          <label className="block space-y-1 text-sm font-semibold"><span>Instructor notes & student assignments</span><textarea rows={3} className={field} value={current.notes} onChange={(event) => update({ notes: event.target.value })} maxLength={6000} placeholder="Notes on lineup, equipment needed, or specific student development goals..." /></label>
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-base">Class activities ({current.items.length})</h3><Button onClick={() => setPicker(true)}><Search />Add from drill library</Button></div>
          <ol className="space-y-2">
            {current.items.map((item, index) => <li key={item.id} className="flex items-center gap-2 rounded-md border bg-card p-3">
              <span className="w-5 shrink-0 text-xs text-muted-foreground">{index + 1}.</span>
              {item.activityId ? <Link to="/app/activity/$id" params={{ id: item.activityId }} className="min-w-0 flex-1 break-words text-sm font-semibold text-accent-text">{item.title}</Link> : <span className="min-w-0 flex-1 break-words text-sm font-semibold">{item.title}</span>}
              <div className="flex shrink-0 gap-0.5">
                <Button size="icon" variant="ghost" disabled={index === 0} aria-label={`Move ${item.title} up`} title="Move up" onClick={() => update({ items: movePlanItem(current.items, index, -1) })}><ArrowUp /></Button>
                <Button size="icon" variant="ghost" disabled={index === current.items.length - 1} aria-label={`Move ${item.title} down`} title="Move down" onClick={() => update({ items: movePlanItem(current.items, index, 1) })}><ArrowDown /></Button>
                <Button size="icon" variant="ghost" aria-label={`Remove ${item.title}`} title="Remove" onClick={() => update({ items: current.items.filter((entry) => entry.id !== item.id) })}><Trash2 /></Button>
              </div>
            </li>)}
          </ol>
          <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); if (custom.trim()) { add(custom.trim()); setCustom(""); } }}>
            <input aria-label="Custom drill" className={field} value={custom} maxLength={240} onChange={(event) => setCustom(event.target.value)} placeholder="Custom class activity or water break" />
            <Button type="submit" variant="outline" disabled={!custom.trim()}><Plus />Add</Button>
          </form>
        </>}
        <div className="flex flex-wrap items-end gap-3 border-t pt-4">
          <label className="space-y-1 text-sm"><span className="block">Copy to another day</span><select aria-label="Copy destination" className={field} value={copyTo} onChange={(event) => { const day = WEEK_DAYS.find((entry) => entry === event.target.value); if (day) setCopyTo(day); }}>{WEEK_DAYS.map((day) => <option key={day}>{day}</option>)}</select></label>
          <Button variant="outline" disabled={copyTo === selected} onClick={() => { if (plan[copyTo].items.length || plan[copyTo].title || plan[copyTo].notes) { if (!window.confirm(`Replace the saved plan for ${copyTo}?`)) return; } save(copyPlanDay(plan, selected, copyTo)); }}><Copy />Copy day</Button>
          <Button variant="ghost" onClick={() => setConfirm("day")}><Trash2 />Clear day</Button>
        </div>
      </section>
      <section className="border-t pt-5">
        <h2 className="mb-4 text-lg">Week overview</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WEEK_DAYS.map((day) => <article key={day} className="week-print-day rounded-md border bg-card p-4">
            <h3 className="text-sm text-accent-text">{day}</h3>
            {plan[day].rest ? <p className="mt-2 text-sm text-muted-foreground">Off - No class</p> : <>
              <p className="mt-2 break-words font-semibold">{plan[day].title || "Class session"}</p>
              <p className="mt-1 text-xs text-muted-foreground">{plan[day].time && `${plan[day].time} · `}{plan[day].duration} minutes</p>
              <ol className="mt-3 list-inside list-decimal space-y-1 text-sm">{plan[day].items.map((item) => <li className="break-words" key={item.id}>{item.title}</li>)}</ol>
              {plan[day].notes && <p className="mt-3 whitespace-pre-wrap break-words text-sm text-muted-foreground">{plan[day].notes}</p>}
            </>}
          </article>)}
        </div>
      </section>
      <Dialog open={picker} onOpenChange={setPicker}><DialogContent className="max-h-[85dvh] max-w-xl overflow-y-auto"><DialogHeader><DialogTitle>Add class activities</DialogTitle><DialogDescription>{selected} · {access.premium ? "All drills & games" : "Basic drills"}</DialogDescription></DialogHeader>
        <input aria-label="Search drills" className={field} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search drills, games, and skills…" />
        <div className="max-h-96 space-y-2 overflow-y-auto">{matches.length ? matches.map((activity) => { const added = current.items.some((item) => item.activityId === activity.id); return <div className="flex items-center gap-3 border-b py-2" key={activity.id}><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{activity.name}</p><p className="text-xs text-muted-foreground">{activity.category} · {activity.duration} min</p></div><Button variant={added ? "outline" : "default"} size="sm" disabled={added} onClick={() => add(activity.name, activity.id)}>{added ? "Added" : "Add"}</Button></div>; }) : <p className="py-6 text-sm text-muted-foreground">No matching drills found.</p>}</div>
      </DialogContent></Dialog>
      <Dialog open={confirm !== null} onOpenChange={(open) => { if (!open) setConfirm(null); }}><DialogContent><DialogHeader><DialogTitle>{confirm === "week" ? "Reset your whole week?" : `Clear ${selected}?`}</DialogTitle><DialogDescription>This removes the saved focus, instructor notes, and class drills. This cannot be undone.</DialogDescription></DialogHeader><div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setConfirm(null)}>Cancel</Button><Button variant="destructive" onClick={() => { save(confirm === "week" ? emptyWeek() : { ...plan, [selected]: emptyDay() }); setConfirm(null); }}>Clear {confirm === "week" ? "week" : "day"}</Button></div></DialogContent></Dialog>
    </div>
  );
}
