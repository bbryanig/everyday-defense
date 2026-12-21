import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { activities, audiences } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHeader } from "@/components/member/Bits";
export const Route = createFileRoute("/app/practice-builder")({ head: () => ({ meta: seo("Quick Class Builder — EVERYDAY DEFENSE", "Build a ready-to-use self-defense class in minutes.") }), component: BuilderPage });
function BuilderPage() {
  const [audience, setAudience] = useState(audiences[0] ?? ""); const [minutes, setMinutes] = useState(60); const [seed, setSeed] = useState(0);
  const plan = useMemo(() => { const pool = activities.filter(a=>!audience || a.audience===audience); const rotated=[...pool.slice(seed%Math.max(pool.length,1)),...pool.slice(0,seed%Math.max(pool.length,1))]; const picked=[] as typeof pool; let total=0; for(const a of rotated){ if(total>=minutes) break; picked.push(a); total+=Math.max(a.duration,5);} return {picked,total}; }, [audience,minutes,seed]);
  return (<div><PageHeader eyebrow="Quick Class Builder" title="Build Your Next Class">Pick the audience and class length. We assemble warm-up, technique, escapes, scenario and finisher drills from your library, including anti-bullying work for kids and teens.</PageHeader>
  <div className="mt-6 flex flex-wrap gap-3"><select value={audience} onChange={e=>setAudience(e.target.value)} className="rounded-lg border bg-card px-3 py-2.5 text-sm">{audiences.map(a=><option key={a} value={a}>{a}</option>)}<option value={audiences.find(a=>a.toLowerCase().includes("kid")) ?? audiences[0]}>Teens — Anti-Bullying</option></select>
  {[45,60,90].map(m=><button key={m} onClick={()=>setMinutes(m)} className={`rounded-lg border px-4 py-2.5 text-sm font-semibold ${minutes===m?"bg-primary text-primary-foreground":"bg-card"}`}>{m} min</button>)}
  <button onClick={()=>setSeed(s=>s+7)} className="rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-ink-foreground">Shuffle drills</button></div>
  <p className="mt-6 text-sm text-muted-foreground">{plan.picked.length} drills · about {plan.total} minutes</p>
  <ol className="mt-3 space-y-3">{plan.picked.map((a,i)=>(<li key={a.id}><Link to="/app/activity/$id" params={{id:a.id}} className="panel flex items-center gap-4 p-4 transition hover:border-primary"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{i+1}</span><span className="min-w-0"><span className="block font-semibold">{a.title}</span><span className="block text-sm text-muted-foreground">{a.category} · {a.duration} min · {a.level}</span></span></Link></li>))}</ol></div>);
}
