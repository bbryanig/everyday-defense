import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, Eye, TrendingUp } from "lucide-react";
import { activities, categories } from "@/lib/activities";
import { useAccess } from "@/lib/access-context";
import { useStoredList } from "@/lib/member-store";
import { ActivityCard } from "@/components/member/ActivityCard";
import { memberHead } from "@/lib/member-head";
export const Route = createFileRoute("/app/progress")({ head: () => memberHead("Student Progress", "Track completed drills, category progress and recently viewed self-defense drills."), component: ProgressPage });
function ProgressPage() {
  const access = useAccess();
  const done = useStoredList("completed");
  const recent = useStoredList("recent");
  const fav = useStoredList("favorites");
  const available = activities.filter((a) => access.premium || a.tier === "basic");
  const completed = available.filter((a) => done.has(a.id));
  const pct = available.length ? Math.round((completed.length / available.length) * 100) : 0;
  const recentActs = recent.list.map((id) => activities.find((a) => a.id === id)).filter(Boolean).slice(0, 4);
  return (<div className="space-y-6">
    <header><p className="eyebrow text-red">Student Progress</p><h1 className="mt-1 text-3xl">Progress Overview</h1><p className="mt-1 text-muted-foreground">Completed drills and category progress for adults, women, teens and kids — anti-bullying progress included.</p></header>
    <div className="grid grid-cols-3 gap-3">
      {[{icon:CheckCircle2,n:`${completed.length}/${available.length}`,label:"Drills completed"},{icon:TrendingUp,n:`${pct}%`,label:"Library progress"},{icon:Eye,n:fav.list.length,label:"Favorites saved"}].map((s) => (
        <div key={s.label} className="rounded-lg border bg-card p-4"><s.icon className="h-5 w-5 text-red" /><p className="mt-2 font-display text-2xl font-bold">{s.n}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>))}
    </div>
    <section className="rounded-lg border bg-card p-5">
      <h2 className="text-xl">Progress by Category</h2>
      <div className="mt-4 space-y-3">{categories.map((c) => { const pool = available.filter((a) => a.category === c); const d = pool.filter((a) => done.has(a.id)).length; const p = pool.length ? Math.round((d / pool.length) * 100) : 0; return (
        <div key={c}><div className="flex justify-between gap-3 text-sm"><span className="font-semibold">{c}</span><span className="text-muted-foreground">{d}/{pool.length} · {p}%</span></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-red" style={{ width: `${p}%` }} /></div></div>); })}</div>
    </section>
    <section><h2 className="mb-3 flex items-center gap-2 text-xl"><Clock className="h-5 w-5 text-red" />Recently Viewed</h2>
      {recentActs.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{recentActs.map((a) => a && <ActivityCard key={a.id} a={a} fav={fav.has(a.id)} done={done.has(a.id)} locked={a.tier === "premium" && !access.premium} />)}</div>
      : <p className="text-sm text-muted-foreground">No drills viewed yet. <Link to="/app/library" search={{}} className="font-semibold text-red underline">Browse drills</Link></p>}</section>
    <section><h2 className="mb-3 flex items-center gap-2 text-xl"><CheckCircle2 className="h-5 w-5 text-red" />Completed Drills</h2>
      {completed.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{completed.slice(0, 9).map((a) => <ActivityCard key={a.id} a={a} fav={fav.has(a.id)} done />)}</div>
      : <p className="text-sm text-muted-foreground">Complete your first drill and it will appear here.</p>}</section>
  </div>);
}
