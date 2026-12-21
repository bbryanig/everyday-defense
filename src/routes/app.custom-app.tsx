import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ImagePlus, LifeBuoy, Smartphone } from "lucide-react";
import { memberHead } from "@/lib/member-head";
export const Route = createFileRoute("/app/custom-app")({ head: () => memberHead("My Custom App", "Put your gym name, logo and colors on your instructor app."), component: CustomPage });
const KEY = "ed_custom_app";
function CustomPage() {
  const [name, setName] = useState(""); const [color, setColor] = useState("#C1272D"); const [color2, setColor2] = useState("#0D1B23");
  const [logo, setLogo] = useState(""); const [saved, setSaved] = useState(false); const [help, setHelp] = useState("");
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "{}"); if (v.name) setName(v.name); if (v.color) setColor(v.color); if (v.color2) setColor2(v.color2); if (v.logo) setLogo(v.logo); } catch {} }, []);
  const save = () => { localStorage.setItem(KEY, JSON.stringify({ name, color, color2, logo })); setSaved(true); };
  const onLogo = (f: File | undefined) => { if (!f) return; const r = new FileReader(); r.onload = () => setLogo(String(r.result)); r.readAsDataURL(f); };
  const phone = (title: string) => (
    <div className="mx-auto w-44 overflow-hidden rounded-[1.6rem] border-4 border-ink bg-card shadow-lg">
      <div className="p-3 text-white" style={{ background: color2 }}>{logo ? <img src={logo} alt="" className="h-9 w-9 rounded object-contain" /> : <Smartphone className="h-6 w-6" style={{ color }} />}<p className="mt-2 truncate font-display text-sm font-bold uppercase">{name || "Your Gym Name"}</p><p className="text-[10px] uppercase tracking-widest" style={{ color }}>Instructor Hub</p></div>
      <div className="space-y-2 p-3"><p className="text-xs font-bold uppercase">{title}</p>{["Drills & Activities", "Watch & Apply", "Quick Class Builder", "Anti-Bullying Kids & Teens"].map((x) => <div key={x} className="rounded-md bg-secondary px-2 py-2 text-[11px] font-semibold">{x}</div>)}<div className="rounded-md px-2 py-2 text-center text-[11px] font-bold text-white" style={{ background: color }}>Open My Classes</div></div>
    </div>);
  return (<div className="space-y-6">
    <header><p className="eyebrow text-red">My Custom App</p><h1 className="mt-1 text-3xl">Your Gym, Your App</h1><p className="mt-1 text-muted-foreground">Add your gym logo, name and colors so the instructor area feels like yours.</p></header>
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 rounded-lg border bg-card p-6">
        <label className="block text-sm font-semibold">Logo upload<span className="mt-1 flex cursor-pointer items-center gap-2 rounded-lg border border-dashed px-3 py-4 text-sm font-normal text-muted-foreground"><ImagePlus className="h-5 w-5 text-red" />{logo ? "Logo selected — tap to change" : "Upload your gym logo"}<input type="file" accept="image/*" className="hidden" onChange={(e) => onLogo(e.target.files?.[0])} /></span></label>
        <label className="block text-sm font-semibold">Gym name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Iron Gym Self-Defense" className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm" /></label>
        <label className="block text-sm font-semibold">Primary color<span className="mt-1 flex items-center gap-3"><input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-11 w-16 rounded-lg border bg-background px-1" /><span className="h-3 flex-1 rounded-full" style={{ background: color }} /></span></label>
        <label className="block text-sm font-semibold">Secondary color<span className="mt-1 flex items-center gap-3"><input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-11 w-16 rounded-lg border bg-background px-1" /><span className="h-3 flex-1 rounded-full" style={{ background: color2 }} /></span></label>
        <button onClick={save} className="w-full rounded-lg bg-red px-5 py-3 font-display font-bold uppercase text-white">Update now</button>
        {saved && <p className="text-sm font-semibold">Saved on this device.</p>}
      </div>
      <div className="rounded-lg border bg-card p-6"><h2 className="text-xl">Live Preview</h2><div className="mt-5 grid grid-cols-2 gap-4">{phone("Dashboard")}{phone("Class Builder")}</div></div>
    </div>
    <section className="rounded-lg border bg-card p-6"><h2 className="flex items-center gap-2 text-xl"><LifeBuoy className="h-5 w-5 text-red" />Need help?</h2><p className="mt-1 text-sm text-muted-foreground">Send us a message and we will help you set up your custom instructor app.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_2fr_auto]"><input placeholder="Your email" className="rounded-lg border bg-background px-3 py-2.5 text-sm" /><input value={help} onChange={(e) => setHelp(e.target.value)} placeholder="Your message" className="rounded-lg border bg-background px-3 py-2.5 text-sm" /><button onClick={() => setHelp("")} className="rounded-lg bg-ink px-5 py-2.5 font-display font-bold uppercase text-ink-foreground">Send</button></div></section>
  </div>);
}
