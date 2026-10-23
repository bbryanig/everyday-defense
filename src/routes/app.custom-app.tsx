import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useContext, useEffect, useRef, useState } from "react";
import { ImagePlus, LifeBuoy, Smartphone, Trash2 } from "lucide-react";
import { AccessContext } from "@/lib/access-context";
import { useBranding } from "@/lib/branding-context";
import { brandingTheme } from "@/lib/branding-theme";
import { getCustomApp, saveCustomApp } from "@/lib/access.functions";
import { TOKEN_KEY } from "@/lib/member-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/app/custom-app")({
  head: () => ({ meta: [
    { title: "My Custom App — Kids Kickboxing" },
    { name: "description", content: "Your academy branding for the Kids Kickboxing coach area." },
    { property: "og:title", content: "My Custom App — Kids Kickboxing" },
    { property: "og:description", content: "Your academy branding for the Kids Kickboxing coach area." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: CustomAppPage });

/** Resize the chosen logo in the browser so it stays small enough to store with the coach's record. */
function resizeLogo(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const max = 320;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      const context = c.getContext("2d");
      if (!context) { URL.revokeObjectURL(img.src); reject(new Error("Canvas unavailable")); return; }
      context.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL("image/png"));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

function CustomAppPage() {
  const access = useContext(AccessContext);
  const { setBranding } = useBranding();
  const load = useServerFn(getCustomApp);
  const save = useServerFn(saveCustomApp);
  const fileRef = useRef<HTMLInputElement>(null);
  const [f, setF] = useState({ gym_name: "", logo_url: "", primary_color: "#d61f26", secondary_color: "#111111", contact_email: access?.email ?? "", notes: "" });
  const [busy, setBusy] = useState<"brand" | "support" | null>(null);
  const [msg, setMsg] = useState({ brand: "", support: "" });

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token || !access?.customApp) return;
    load({ data: { token } }).then((r) => {
      if (!r) return;
      setF({ gym_name: r.gym_name, logo_url: r.logo_url ?? "", primary_color: r.primary_color ?? "#d61f26", secondary_color: r.secondary_color ?? "#111111", contact_email: r.contact_email, notes: r.notes ?? "" });
    }).catch(() => {});
  }, [access, load]);

  if (!access?.customApp) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-foreground">This area is only available with the Custom-Branded App upgrade.</p>
        <Link to="/app" className="mt-3 inline-block text-accent-text underline">Back to dashboard</Link>
      </div>
    );
  }

  const persist = async (kind: "brand" | "support") => {
    if (f.gym_name.trim().length < 2) {
      setMsg({ ...msg, [kind]: "Please enter your gym name first (at least 2 letters)." });
      return;
    }
    setBusy(kind); setMsg({ brand: "", support: "" });
    try {
      await save({ data: { token: localStorage.getItem(TOKEN_KEY) ?? "", ...f } });
      setBranding({ gym_name: f.gym_name.trim(), logo_url: f.logo_url || null, primary_color: f.primary_color, secondary_color: f.secondary_color });
      setMsg({ brand: "", support: "", [kind]: kind === "brand" ? "Updated! Your app now shows your gym's name, logo and colors." : "Sent! Our team will reply to " + (f.contact_email || access.email) + "." });
    } catch {
      setMsg({ brand: "", support: "", [kind]: "Something went wrong. Please check the fields and try again." });
    } finally { setBusy(null); }
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return setMsg({ ...msg, brand: "Please choose a PNG, JPG or WebP image." });
    try { setF({ ...f, logo_url: await resizeLogo(file) }); setMsg({ ...msg, brand: "" }); }
    catch { setMsg({ ...msg, brand: "Could not read this image. Try another file." }); }
  };

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <div>
      <h1 className="text-2xl min-[380px]:text-3xl">My Custom App</h1>
      <p className="mt-1 text-muted-foreground">Add your gym's logo, name and colors — your coach app updates instantly.</p>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_440px]">
        <form onSubmit={(e) => { e.preventDefault(); persist("brand"); }} className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-6">
          <div>
            <p className="text-sm font-semibold">Gym logo</p>
            <div className="mt-2 flex items-center gap-4">
              <button type="button" onClick={() => fileRef.current?.click()} className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-dashed border-border bg-secondary hover:border-primary">
                {f.logo_url ? <img src={f.logo_url} alt="Your logo" className="h-full w-full object-contain p-1" /> : <ImagePlus className="h-8 w-8 text-muted-foreground" />}
              </button>
              <div className="space-y-2">
                <Button type="button" variant="outline" onClick={() => fileRef.current?.click()}>{f.logo_url ? "Change logo" : "Upload logo"}</Button>
                {f.logo_url && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => setF({ ...f, logo_url: "" })} className="text-muted-foreground"><Trash2 className="h-4 w-4" /> Remove</Button>
                )}
                <p className="text-xs text-muted-foreground">PNG, JPG or WebP from your phone or computer.</p>
              </div>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={onFile} className="hidden" />
            </div>
          </div>
          <label className="block text-sm font-semibold">Gym / academy name
            <Input required minLength={2} maxLength={120} value={f.gym_name} onChange={set("gym_name")} placeholder="e.g. Future Kickboxing" className="mt-1" /></label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm font-semibold">Main color
              <Input type="color" value={f.primary_color} onChange={set("primary_color")} className="mt-1 h-11 p-1" /></label>
            <label className="block text-sm font-semibold">Second color
              <Input type="color" value={f.secondary_color} onChange={set("secondary_color")} className="mt-1 h-11 p-1" /></label>
          </div>
          <Button type="submit" disabled={busy !== null} className="w-full sm:w-auto">{busy === "brand" ? "Updating…" : "Update now"}</Button>
          {msg.brand && <p className="text-sm font-medium text-accent-text">{msg.brand}</p>}
        </form>

        <div style={brandingTheme(f)} className="rounded-xl border border-border bg-card p-4">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground"><Smartphone className="h-4 w-4" /> Live preview</p>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <figure>
              <Phone>
                <BrandBar f={f} />
                <div className="space-y-2 p-2.5">
                  <p className="text-[12px] font-bold leading-tight">Welcome back, <span className="text-accent-text">Coach!</span></p>
                  <div className="rounded-lg bg-ink p-2 text-ink-foreground">
                    <p className="text-[7px] font-bold uppercase text-ink-foreground">Today's focus</p>
                    <p className="mt-0.5 text-[10px] font-bold text-ink-foreground">Kicks</p>
                    <span className="mt-1 inline-block rounded bg-primary px-1.5 py-0.5 text-[7px] font-bold text-accent-text-foreground">Start class</span>
                  </div>
                  {["Library", "Practice Plans", "Student Progress"].map((x) => (
                    <div key={x} className="rounded-md border-l-[3px] border-primary bg-card p-1.5 text-[9px] font-semibold">{x}</div>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 bg-ink py-1.5 text-center text-[7px] font-semibold text-ink-foreground">
                  {["Home", "Library", "Favorites", "More"].map((x, i) => (
                    <span key={x} className={i === 0 ? "text-primary" : "opacity-70"}>{x}</span>
                  ))}
                </div>
              </Phone>
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">Home screen</figcaption>
            </figure>
            <figure>
              <Phone>
                <div className="absolute inset-0 bg-ink text-ink-foreground">
                  <div className="border-b border-ink-soft"><BrandBar f={f} /></div>
                  <div className="space-y-0.5 p-2">
                    {["Dashboard", "Drills & Activities", "Kickboxing Games", "Warm-Ups", "Practice Plans", "Coaching Resources", "Student Progress", "Motivation & Rewards", "Favorites", "My Custom App"].map((x, i) => (
                      <div key={x} className={`truncate rounded px-2 py-1 text-[8px] font-medium ${i === 0 ? "bg-primary text-accent-text-foreground" : "text-ink-foreground opacity-80"}`}>{x}</div>
                    ))}
                  </div>
                </div>
              </Phone>
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">Menu</figcaption>
            </figure>
          </div>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); persist("support"); }} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
        <div>
          <h2 className="flex items-center gap-2 text-lg"><LifeBuoy className="h-5 w-5 text-accent-text" /> Need help?</h2>
          <p className="mt-1 text-sm text-muted-foreground">Only if you need support with your custom app — leave your email and a message.</p>
        </div>
        <label className="block text-sm font-semibold">Contact email
          <Input type="email" value={f.contact_email} onChange={set("contact_email")} className="mt-1" /></label>
        <label className="block text-sm font-semibold">Message
          <textarea maxLength={2000} rows={4} value={f.notes} onChange={set("notes")} className="mt-1 w-full rounded-md border border-input bg-background p-3 text-sm" /></label>
        <Button type="submit" variant="outline" disabled={busy !== null}>{busy === "support" ? "Sending…" : "Send to support"}</Button>
        {msg.support && <p className="text-sm text-muted-foreground">{msg.support}</p>}
      </form>
    </div>
  );
}

type Brand = { gym_name: string; logo_url: string; primary_color: string; secondary_color: string };

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[200px] rounded-[2rem] border-[7px] border-ink bg-ink shadow-xl">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-secondary" style={{ aspectRatio: "9 / 19" }}>
        <div className="absolute left-1/2 top-1 z-10 h-3 w-14 -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}

function BrandBar({ f }: { f: Brand }) {
  return (
    <div className="flex items-center gap-1.5 bg-ink px-2.5 pb-2 pt-6 text-ink-foreground">
      {f.logo_url && <img src={f.logo_url} alt="" className="h-6 w-auto max-w-10 shrink-0 object-contain" />}
      <span className="min-w-0 flex-1 truncate text-[10px] font-bold uppercase">{f.gym_name || "Your Gym Name"}</span>
      <span className="shrink-0 space-y-0.5">{[0, 1, 2].map((i) => <span key={i} className="block h-0.5 w-3 bg-ink-foreground" />)}</span>
    </div>
  );
}
