import { createFileRoute, Link } from "@tanstack/react-router";
import { programs } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHeader } from "@/components/member/Bits";
import { useMemberState } from "@/lib/member-store";
export const Route = createFileRoute("/app/weekly-plan")({ head: () => ({ meta: seo("My Weekly Plan — EVERYDAY DEFENSE", "Your week-by-week class schedule.") }), component: WeeklyPage });
function WeeklyPage(){ const state=useMemberState(); return (<div><PageHeader eyebrow="My Weekly Plan" title="Your Week-by-Week Schedule">Adult, women and kids programs laid out week by week, so every class is planned before you walk into the gym.</PageHeader>
<div className="mt-8 space-y-10">{programs.map(p=>(<section key={p.id}><h2 className="text-xl font-semibold">{p.name}</h2><p className="text-sm text-muted-foreground">{p.tagline}</p><div className="mt-4 grid gap-4 md:grid-cols-2">{p.weeks.map(w=>(<Link key={w.week} to="/app/program/$programId/week/$week" params={{programId:p.id,week:String(w.week)}} className="panel p-5 transition hover:border-primary"><p className="eyebrow text-accent-text">Week {w.week}</p><h3 className="mt-1 font-semibold">{w.title}</h3><ul className="mt-3 space-y-1 text-sm text-muted-foreground">{w.lessons.map(l=><li key={l.id}>{state.lessons.includes(l.id)?"✓":"○"} Lesson {l.number}: {l.title}</li>)}</ul></Link>))}</div></section>))}</div></div>); }
