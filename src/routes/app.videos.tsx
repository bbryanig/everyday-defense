import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PlayCircle, Search } from "lucide-react";
import { activities, categories } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHeader } from "@/components/member/Bits";
export const Route = createFileRoute("/app/videos")({ head: () => ({ meta: seo("Watch & Apply — EVERYDAY DEFENSE", "Step-by-step technique guides for instructors.") }), component: VideosPage });
function VideosPage() {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("");
  const list = activities.filter((a) => (!cat || a.category === cat) && (!q || `${a.title} ${a.summary}`.toLowerCase().includes(q.toLowerCase()))).slice(0, 60);
  return (<div><PageHeader eyebrow="Watch & Apply" title="Drill Videos & Technique Guides">Watch the technique, then apply it in class. Step-by-step guides for adults, women, teens and kids, including anti-bullying drills for kids and teens. Video demonstrations are added to each guide as they are produced.</PageHeader>
  <div className="mt-6 flex flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search technique guides…" className="w-full rounded-lg border bg-card py-2.5 pl-9 pr-3 text-sm" /></label>
  <select value={cat} onChange={(e)=>setCat(e.target.value)} className="rounded-lg border bg-card px-3 py-2.5 text-sm"><option value="">All categories</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(a=>(<Link key={a.id} to="/app/activity/$id" params={{id:a.id}} className="panel group p-5 transition hover:border-primary"><PlayCircle className="h-8 w-8 text-primary" /><p className="eyebrow mt-3 text-accent-text">{a.category} · {a.audience}</p><h3 className="mt-1 font-semibold group-hover:text-accent-text">{a.title}</h3><p className="mt-2 text-sm text-muted-foreground">{a.summary}</p><p className="mt-3 text-xs font-semibold">Watch & Apply guide · {a.duration} min · {a.level}</p></Link>))}</div></div>);
}
