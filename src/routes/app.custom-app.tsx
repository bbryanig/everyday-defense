import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Smartphone } from "lucide-react";
import { seo } from "@/lib/seo";
import { PageHeader } from "@/components/member/Bits";
export const Route = createFileRoute("/app/custom-app")({ head: () => ({ meta: seo("My Custom App — EVERYDAY DEFENSE", "Put your gym name on your instructor app.") }), component: CustomPage });
const KEY="ed_custom_app";
function CustomPage(){ const [name,setName]=useState(""); const [color,setColor]=useState("#C1272D"); const [saved,setSaved]=useState(false);
 useEffect(()=>{ try{ const v=JSON.parse(localStorage.getItem(KEY)??"{}"); if(v.name)setName(v.name); if(v.color)setColor(v.color);}catch{} },[]);
 const save=()=>{ localStorage.setItem(KEY,JSON.stringify({name,color})); setSaved(true); };
 return (<div><PageHeader eyebrow="My Custom App" title="Your Gym, Your App">Add your gym name and brand color so the instructor area feels like yours on this device.</PageHeader>
 <div className="mt-8 grid gap-6 md:grid-cols-2"><div className="panel space-y-4 p-6"><label className="block text-sm font-semibold">Gym name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Iron Gym Self-Defense" className="mt-1 w-full rounded-lg border bg-card px-3 py-2.5 text-sm" /></label>
 <label className="block text-sm font-semibold">Brand color<input type="color" value={color} onChange={e=>setColor(e.target.value)} className="mt-1 h-11 w-full rounded-lg border bg-card px-2" /></label>
 <button onClick={save} className="btn-cta !px-5 !py-2.5 text-sm">Save my app</button>{saved&&<p className="text-sm font-semibold">Saved on this device.</p>}</div>
 <div className="panel p-6"><Smartphone className="h-8 w-8" style={{color}} /><p className="mt-4 text-2xl font-bold uppercase" style={{color}}>{name||"Your Gym Name"}</p><p className="mt-1 text-sm text-muted-foreground">Self-Defense Drills for Instructors</p><div className="mt-5 rounded-lg px-4 py-3 text-center font-semibold text-white" style={{background:color}}>Open My Classes</div></div></div></div>); }
