import { createFileRoute, Link } from "@tanstack/react-router";
import { programs } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHeader } from "@/components/member/Bits";
export const Route = createFileRoute("/app/plans")({ head: () => ({ meta: seo("Class Plans — EVERYDAY DEFENSE", "Ready-to-use self-defense lesson plans.") }), component: PlansPage });
function PlansPage(){ return (<div><PageHeader eyebrow="Class Plans" title="Ready-to-Use Lesson Plans">Complete structured plans for adults, women, teens and kids. Open a program and teach week by week, lesson by lesson.</PageHeader>
<div className="mt-8 grid gap-4 md:grid-cols-3">{programs.map(p=>(<Link key={p.id} to="/app/program/$programId" params={{programId:p.id}} className="panel p-6 transition hover:border-primary"><p className="eyebrow text-accent-text">{p.weeks.length} weeks · {p.weeks.reduce((n,w)=>n+w.lessons.length,0)} lessons</p><h3 className="mt-2 text-lg font-semibold">{p.name}</h3><p className="mt-2 text-sm text-muted-foreground">{p.description}</p><ul className="mt-4 space-y-1 text-sm text-muted-foreground">{p.objectives.slice(0,4).map(o=><li key={o}>✓ {o}</li>)}</ul></Link>))}</div>
<div className="panel mt-6 p-6"><h3 className="font-semibold">Need a single class fast?</h3><p className="mt-1 text-sm text-muted-foreground">Use the Quick Class Builder for a 45, 60 or 90-minute session.</p><Link to="/app/practice-builder" className="btn-cta mt-4 inline-flex !px-5 !py-2.5 text-sm">Open Quick Class Builder</Link></div></div>); }
