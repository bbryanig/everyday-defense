import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CalendarPlus, Clock, Crown, Printer, Shuffle, Wand2 } from "lucide-react";
import { AGE_LABELS, ageGroups, categories } from "@/lib/activities";
import { useAccess } from "@/lib/access-context";
import { buildPractice, GAMES, PRACTICE_LENGTHS, WARM_UP } from "@/lib/practice-builder";
import { appImages, techniqueImage } from "@/lib/technique-image";
import { readWeeklyPlan, saveWeeklyPlan, WEEK_DAYS, type WeekDay } from "@/lib/weekly-plan";
import { memberHead } from "@/lib/member-head";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/practice-builder")({
  head: () => memberHead("Quick Class Builder", "Build a complete self-defense class in seconds by age, length and focus."),
  component: ClassBuilder,
});

const skillCats = categories.filter((c) => c !== WARM_UP && c !== GAMES);

function ClassBuilder() {
  const access = useAccess();
  const [minutes, setMinutes] = useState(45);
  const [age, setAge] = useState("6-12");
  const [focus, setFocus] = useState<string[]>(["Strikes: Palm Heels & Elbows", "Grab Releases & Wrist Escapes", "Anti-Bullying for Kids & Teens"]);
  const [seed, setSeed] = useState(1);
  const [day, setDay] = useState<WeekDay>("Monday");
  const [saved, setSaved] = useState("");
  const blocks = useMemo(() => buildPractice({ minutes, age, focus, premium: access.premium, seed }), [minutes, age, focus, access.premium, seed]);
  const total = blocks.reduce((t, b) => t + b.activity.duration, 0);
  const toggle = (c: string) => setFocus((f) => (f.includes(c) ? f.filter((x) => x !== c) : [...f, c]));

  const addToWeek = () => {
    const week = readWeeklyPlan(access.email);
    week[day] = {
      ...week[day],
      rest: false,
      title: week[day].title || `Class — ${focus.length ? focus.map((f) => f.split(" ")[0]).join(", ") : "Mixed skills"}`,
      duration: total,
      items: blocks.map((b, i) => ({ id: `${Date.now()}-${i}`, title: b.activity.name, activityId: b.activity.id })),
    };
    saveWeeklyPlan(access.email, week);
    setSaved(`Saved to ${day} in your Weekly Plan.`);
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow text-red">Planning tool</p>
        <h1 className="mt-1 text-3xl">Quick Class Builder</h1>
        <p className="mt-1 text-muted-foreground">Pick class length, level, focus and equipment — get a ready-to-run class for adults, women, teens and kids, anti-bullying included.</p>
      <img src={appImages.challenge} alt="Instructor building a class with adult and teen students, pads and gloves ready" className="mt-4 aspect-[21/9] w-full rounded-2xl object-cover object-[center_30%]" />
      </header>

      <div className="grid gap-4 rounded-xl border bg-card p-5 md:grid-cols-4">
        <label className="text-sm font-semibold">Age group
          <select value={age} onChange={(e) => setAge(e.target.value)} className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm font-normal">
            {ageGroups.map((g) => <option key={g} value={g}>{AGE_LABELS[g] ?? g}</option>)}<option value="6-12">Teens — Anti-Bullying</option>
          </select>
        </label>
        <div className="text-sm font-semibold">Class length
          <div className="mt-1 grid grid-cols-4 gap-2">
            {PRACTICE_LENGTHS.map((m) => <Button key={m} type="button" size="sm" variant={m === minutes ? "default" : "outline"} onClick={() => setMinutes(m)}>{m} min</Button>)}
          </div>
        </div>
        <div className="flex items-end gap-2">
          <Button type="button" variant="outline" className="flex-1" onClick={() => setSeed((s) => s + 1)}><Shuffle />Shuffle drills</Button>
          <Button type="button" variant="outline" onClick={() => window.print()} aria-label="Print class"><Printer /></Button>
        </div>
        <label className="text-sm font-semibold">Level<select className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm font-normal"><option>All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
        <label className="text-sm font-semibold">Equipment<select className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm font-normal"><option>Any equipment</option><option>No equipment</option><option>Focus pads</option><option>Gloves</option><option>Mats</option></select></label>
        <div className="md:col-span-3">
          <p className="text-sm font-semibold">Focus</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {skillCats.map((c) => (
              <button key={c} type="button" onClick={() => toggle(c)} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${focus.includes(c) ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:border-primary"}`}>{c}</button>
            ))}
          </div>
        </div>
      </div>

      {!access.premium && (
        <p className="flex items-center gap-2 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground"><Crown className="h-4 w-4 text-red" />Basic classes use Basic drills only. Premium adds 190 more activities (360+ total vs Basic 170+) to every class.</p>
      )}

      <section className="rounded-xl border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <div>
            <h2 className="text-xl text-ink">Your {minutes}-Minute Class</h2>
            <p className="flex items-center gap-1 text-sm text-muted-foreground"><Clock className="h-4 w-4" />{total} minutes of drills · {AGE_LABELS[age]}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select value={day} onChange={(e) => setDay(e.target.value as WeekDay)} className="rounded-lg border bg-background px-3 py-2 text-sm">
              {WEEK_DAYS.map((d) => <option key={d}>{d}</option>)}
            </select>
            <Button type="button" variant="outline" onClick={() => window.print()}><Printer />Print</Button><Button type="button" className="bg-red text-white hover:bg-red/90" onClick={() => setSeed((x) => x + 1)}><Shuffle />Shuffle</Button><Button type="button" onClick={addToWeek}><CalendarPlus />Add to Weekly Plan</Button>
          </div>
        </div>
        {saved && <p role="status" className="border-b bg-secondary px-5 py-2 text-sm font-semibold text-field">{saved}</p>}
        <ol className="divide-y">
          {blocks.map((b, i) => {
            const img = techniqueImage(b.activity);
            return (
              <li key={b.activity.id} className="flex items-center gap-4 p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-extrabold text-ink-foreground">{i + 1}</span>
                <img src={img.src} alt="" width={96} height={72} loading="lazy" className="hidden h-14 w-20 shrink-0 rounded-md object-cover sm:block" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase text-red">{b.label} · {b.activity.category}</p>
                  <Link to="/app/activity/$id" params={{ id: b.activity.id }} className="font-semibold hover:text-primary">{b.activity.name}</Link>
                  <p className="line-clamp-1 text-xs text-muted-foreground">{b.activity.objective}</p>
                </div>
                <span className="shrink-0 text-sm font-semibold">{b.activity.duration} min</span>
              </li>
            );
          })}
        </ol>
        <p className="flex items-center gap-2 border-t p-4 text-xs text-muted-foreground"><Wand2 className="h-4 w-4" />Add 5 minutes for water breaks and a quick class huddle.</p>
      </section>
    </div>
  );
}
