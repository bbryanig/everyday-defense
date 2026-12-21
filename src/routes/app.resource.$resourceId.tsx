import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { useAccess } from "@/lib/access-context";
import type { Bonus } from "@/lib/content";
import { memberActions, useMemberState } from "@/lib/member-store";
import { usePremiumContent } from "@/lib/premium";
import { seo } from "@/lib/seo";
import { PageHeader, PremiumNotice, ProgressBar } from "@/components/member/Bits";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/resource/$resourceId")({
  head: () => ({ meta: seo("Resource — PRACTICAL SELF-DEFENSE", "Interactive and printable personal safety resource.") }),
  component: ResourcePage,
});

function ResourcePage() {
  const { resourceId } = Route.useParams();
  const access = useAccess();
  const premium = usePremiumContent();
  const back = <Link to="/app/resources" className="no-print inline-flex items-center gap-1 text-sm font-semibold text-accent-text"><ArrowLeft className="h-4 w-4" /> Resource Center</Link>;
  if (!access.premium) return <div className="space-y-6">{back}<PremiumNotice title="This resource is part of the Premium plan" text="Premium unlocks the planner, the family workbook and the 30-day challenge." /></div>;
  const bonus = premium.data?.bonuses.find((b) => b.id === resourceId);
  if (!bonus) return <div className="space-y-6">{back}<p role="status" className="text-muted-foreground">{premium.isLoading ? "Loading resource…" : "This resource could not be loaded. Check your connection and reload the page."}</p></div>;
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {back}
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <PageHeader eyebrow="Premium Bonus" title={bonus.name}>{bonus.description}</PageHeader>
        <Button variant="outline" className="no-print" onClick={() => window.print()}><Printer className="h-4 w-4" /> Print or save as PDF</Button>
      </div>
      {bonus.days ? <Challenge bonus={bonus} /> : <Sections bonus={bonus} />}
    </div>
  );
}

function Sections({ bonus }: { bonus: Bonus }) {
  const state = useMemberState();
  return (
    <>
      {(bonus.sections ?? []).map((s, si) => (
        <section key={s.title} className="panel break-inside-avoid p-6">
          <h2 className="text-xl">{s.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{s.intro}</p>
          {s.type === "checklist" ? (
            <ul className="mt-4 space-y-2">
              {(s.items ?? []).map((item, i) => {
                const key = `${bonus.id}:${si}:${i}`;
                return (
                  <li key={key}>
                    <label className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-lg p-2 text-sm hover:bg-secondary">
                      <input type="checkbox" className="mt-0.5 h-4 w-4 accent-(--primary)" checked={state.checks.includes(key)} onChange={() => memberActions.toggle("checks", key)} />
                      <span>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-4 space-y-4">
              {(s.fields ?? []).map((f) => {
                const key = `${bonus.id}:${f.key}`;
                return (
                  <label key={key} className="block text-sm">
                    <span className="font-semibold">{f.label}</span>
                    <textarea rows={2} value={state.notes[key] ?? ""} onChange={(e) => memberActions.setNote(key, e.target.value)} placeholder={f.placeholder} className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2 outline-hidden focus:border-primary" />
                  </label>
                );
              })}
            </div>
          )}
        </section>
      ))}
      <p className="text-xs text-muted-foreground">Your answers are saved on this device only. Avoid writing passwords or other sensitive details.</p>
    </>
  );
}

function Challenge({ bonus }: { bonus: Bonus }) {
  const state = useMemberState();
  const days = bonus.days ?? [];
  const percent = Math.round((state.days.length / Math.max(days.length, 1)) * 100);
  return (
    <>
      <div className="panel p-5">
        <div className="mb-2 flex justify-between text-sm"><span className="font-semibold">Challenge progress</span><span className="text-muted-foreground">{state.days.length} of {days.length} days</span></div>
        <ProgressBar percent={percent} label="Challenge progress" />
      </div>
      <ol className="space-y-4">
        {days.map((d) => {
          const done = state.days.includes(d.day);
          const key = `${bonus.id}:day${d.day}`;
          return (
            <li key={d.day} className={`panel break-inside-avoid p-5 ${done ? "border-primary" : ""}`}>
              <label className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <input type="checkbox" className="mt-1 h-5 w-5 accent-(--primary)" checked={done} onChange={() => memberActions.toggleDay(d.day)} aria-label={`Day ${d.day} completed`} />
                <span><span className="eyebrow text-accent-text">Day {d.day}</span><span className="mt-1 block font-display text-lg font-bold leading-snug">{d.title}</span></span>
              </label>
              <p className="mt-3 text-sm text-muted-foreground"><strong className="text-foreground">Objective:</strong> {d.objective}</p>
              <p className="mt-2 text-sm">{d.instruction}</p>
              <label className="mt-3 block text-sm">
                <span className="font-semibold">{d.reflection}</span>
                <textarea rows={2} value={state.notes[key] ?? ""} onChange={(e) => memberActions.setNote(key, e.target.value)} placeholder="Your reflection…" className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2 outline-hidden focus:border-primary" />
              </label>
            </li>
          );
        })}
      </ol>
    </>
  );
}
