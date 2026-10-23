import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Quote } from "lucide-react";
import { DAYS, dayIndex, defaultPlan, loadPlan } from "@/lib/weekly-plan";
import { activities } from "@/lib/activities";
import { useAccess } from "@/lib/access-context";
import { useStoredList } from "@/lib/member-store";
import focusImg from "@/assets/app-focus-kick.webp";
import drillImg from "@/assets/app-drill-teep.webp";
import mascot from "@/assets/app-mascot.webp";
import jabCard from "@/assets/card-jab.jpg";
import { CategoryTiles } from "@/components/member/CategoryTiles";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [
    { title: "Coach Home — Kids Kickboxing" },
    { name: "description", content: "Your daily Kids Kickboxing class focus and coaching activities." },
    { property: "og:title", content: "Coach Home — Kids Kickboxing" },
    { property: "og:description", content: "Your daily Kids Kickboxing class focus and coaching activities." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Dashboard });

const focusCycle = ["Kicks", "Punches", "Footwork", "Defense", "Pad Work", "Kick Combinations", "Coordination"];
const quotes = [
  "Discipline today builds stronger kids tomorrow.",
  "Respect first, technique second, power last.",
  "A good guard protects more than your face — it builds confidence.",
  "Small steps on the pads become big steps in life.",
  "Every champion was once a beginner who kept showing up.",
  "Balance in the stance, balance in the mind.",
  "Train hard, stay humble, help your teammates.",
];

function Dashboard() {
  const access = useAccess();
  const done = useStoredList("completed");
  const day = Math.floor(Date.now() / 86400000);
  const focus = focusCycle[day % focusCycle.length]!;
  const teeps = activities.filter((a) => a.tier === "basic" && /front kick|push kick/i.test(a.name));
  const drill = (teeps.length ? teeps : activities)[day % (teeps.length || activities.length)]!;
  const quote = quotes[day % quotes.length]!;
  const firstName = access.name?.split(" ")[0];
  const pct = Math.round((done.list.length / activities.length) * 100);
  const [week, setWeek] = useState(defaultPlan);
  useEffect(() => setWeek(loadPlan()), []);
  const todayIdx = dayIndex(new Date().getDay());
  const weekGoal = 5;
  const weekDone = Math.min(done.list.length % (weekGoal + 1), weekGoal);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl leading-tight min-[380px]:text-3xl sm:text-4xl">
          <span className="text-muted-foreground">Welcome back,</span> <span className="text-foreground font-extrabold">{firstName ?? "Coach"}!</span>
        </h1>
        <p className="mt-1 text-muted-foreground">More engaging classes. Stronger kids. A brighter future.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { owned: access.curriculum12, id: "mastery-12-week", title: "12-Week Mastery Curriculum", sub: "Step-by-step 12-week program", buy: "/upsell-1" as const },
          { owned: access.fasttrack4, id: "fast-track-4-week", title: "4-Week Fast-Track Curriculum", sub: "Quick-start 4-week program", buy: "/downsell-1" as const },
        ].map((c) => {
          const inner = (
            <>
              <div>
                <p className="eyebrow opacity-80">{c.owned ? "Your program" : "Upgrade"}</p>
                <h2 className="mt-1 text-lg leading-tight">{c.title}</h2>
                <p className="mt-1 text-sm opacity-80">{c.sub}</p>
              </div>
              <ArrowRight className="h-6 w-6 shrink-0" />
            </>
          );
          const cls = "flex items-center justify-between gap-4 rounded-xl bg-primary p-5 text-primary-foreground shadow-lg transition hover:opacity-90";
          return c.owned ? (
            <Link key={c.id} to="/app/plan/$planId" params={{ planId: c.id }} className={cls}>{inner}</Link>
          ) : (
            <Link key={c.id} to={c.buy} className={cls}>{inner}</Link>
          );
        })}
      </div>

      <Link to="/app/resources" className="flex flex-col overflow-hidden rounded-xl bg-primary text-primary-foreground shadow-lg transition hover:opacity-90 sm:flex-row">
        <img src={jabCard} alt="Printable technique cards" width={992} height={672} loading="lazy" className="aspect-[3/2] w-full object-cover sm:w-64" />
        <div className="flex flex-1 flex-col justify-center gap-2 p-5">
          <p className="eyebrow opacity-80">Bonus</p>
          <h2 className="text-lg leading-tight sm:text-xl">Bonus Resources — Extra Tools for Better Sessions</h2>
          <p className="text-sm opacity-85">Printable technique cards (jab, cross, hook, front kick, roundhouse), weekly training planners and coaching checklists.</p>
          <span className="mt-1 flex items-center gap-2 text-sm font-semibold">Open Bonus Resources <ArrowRight className="h-4 w-4" /></span>
        </div>
      </Link>


      <div className="grid gap-4 lg:grid-cols-4">
        {/* Today's focus */}
        <div className="relative min-h-72 overflow-hidden rounded-xl bg-ink p-5 text-ink-foreground sm:min-h-0 sm:rounded-2xl sm:p-6 lg:col-span-2">
          <div className="relative z-10 max-w-[62%] sm:max-w-[48%]">
            <p className="text-sm font-semibold">Today's Focus</p>
            <h2 className="mt-2 text-xl leading-tight text-primary min-[380px]:text-2xl">{focus} Fundamentals</h2>
            <p className="mt-2 text-sm opacity-75">{activities.filter((a) => a.category === focus).length} ready-to-run activities.</p>
            <Link to="/app/library" search={{ category: focus }} className="btn-cta mt-5 !px-4 !py-2.5 text-xs sm:!px-5 sm:text-sm">View Activities</Link>
          </div>
          <div className="absolute inset-y-0 right-0 w-[46%] bg-secondary/10 sm:w-[52%]" aria-hidden="true" />
          <img src={focusImg} alt="Kid demonstrating a controlled Kickboxing kick" width={1024} height={1024} className="absolute bottom-0 right-0 h-[72%] w-[46%] object-contain object-bottom sm:-bottom-4 sm:h-[115%] sm:w-auto" />
        </div>

        {/* Drill of the day */}
        <Link to="/app/activity/$id" params={{ id: drill.id }} className="group relative min-h-52 overflow-hidden rounded-xl border bg-card p-5 hover:border-primary sm:rounded-2xl">
          <p className="text-xs font-semibold text-muted-foreground">Drill of the Day</p>
          <h3 className="mt-1 max-w-[58%] text-lg leading-tight sm:max-w-[60%]">{drill.name}</h3>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-text">Open drill <ArrowRight className="h-3 w-3" /></span>
          <div className="absolute inset-y-0 right-0 w-[42%] bg-secondary/40" aria-hidden="true" />
          <img src={drillImg} alt="Kid demonstrating a controlled front kick" loading="lazy" width={1024} height={1024} className="absolute bottom-0 right-0 h-[76%] w-[42%] object-contain object-bottom" />
        </Link>

        {/* Quote */}
        <div className="rounded-xl border bg-card p-5 sm:rounded-2xl">
          <p className="text-xs font-semibold text-muted-foreground">Quote of the Day</p>
          <Quote className="mt-3 h-6 w-6 text-accent-text" />
          <p className="mt-2 font-semibold leading-snug">{quote}</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Progress ring */}
        <div className="flex flex-col rounded-xl border bg-card p-4 sm:rounded-2xl sm:p-5 lg:row-span-2">
          <p className="text-sm font-semibold">Class Progress</p>
          <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(var(--primary) ${pct * 3.6}deg, var(--secondary) 0)` }}>
              <div className="grid h-[74px] w-[74px] place-items-center rounded-full bg-card font-display text-xl">{pct}%</div>
            </div>
            <div className="text-sm">
              <p className="font-semibold">{done.list.length ? "Great job!" : "Let's start!"}</p>
              <p className="text-muted-foreground">Keep bringing variety to class.</p>
            </div>
          </div>
          <div className="mt-6 flex flex-1 items-end gap-2" style={{ minHeight: 96 }}>
            {focusCycle.map((c) => {
              const total = activities.filter((a) => a.category === c).length || 1;
              const n = done.list.filter((id) => activities.find((a) => a.id === id)?.category === c).length;
              return (
                <div key={c} className="flex flex-1 flex-col items-center gap-1" title={`${c}: ${n}/${total}`}>
                  <div className="flex h-24 w-full items-end rounded bg-muted">
                    <div className="w-full rounded bg-muted-foreground/50" style={{ height: `${Math.max(8, (n / total) * 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Week plan */}
        <div className="rounded-xl border bg-card p-4 sm:rounded-2xl sm:p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">This Week's Plan</p>
            <Link to="/app/weekly-plan" className="text-xs font-semibold text-accent-text">Edit my plan</Link>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1 text-center min-[380px]:gap-2">
            {week.map((d, i) => {
              const isToday = i === todayIdx;
              const past = i < todayIdx;
              return (
                <Link to="/app/weekly-plan" key={DAYS[i]} className="flex flex-col items-center">
                  <p className={`text-[10px] font-semibold min-[380px]:text-xs ${isToday ? "rounded-full bg-primary px-2 py-0.5 text-primary-foreground" : "text-muted-foreground"}`}>{DAYS[i]!.toUpperCase()}</p>
                  {!d.active ? (
                    <span className="mt-2 text-[10px] text-muted-foreground">Rest</span>
                  ) : past ? (
                    <span className="mt-2 grid h-8 w-8 place-items-center rounded-full bg-ink text-ink-foreground"><Check className="h-4 w-4" /></span>
                  ) : isToday ? (
                    <p className="mt-2 break-words text-[10px] font-bold leading-tight text-foreground min-[380px]:text-xs sm:text-sm">{d.focus || "Class"}</p>
                  ) : (
                    <span className="mt-2 h-8 w-8 rounded-full border-2 border-border bg-muted" title={d.focus} />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Kids corner */}
        <div className="relative min-h-40 overflow-hidden rounded-xl border bg-card p-5 sm:rounded-2xl lg:col-span-2">
          <p className="text-sm font-semibold">Kids Corner</p>
          <p className="mt-2 text-sm font-semibold">New Activities</p>
          <p className="text-xs text-muted-foreground">Keep your students engaged!</p>
          <div className="mt-3 flex max-w-[62%] items-center gap-3 sm:max-w-[70%]">
            <div className="h-2 flex-1 rounded-full bg-secondary"><div className="h-2 rounded-full bg-primary" style={{ width: `${(weekDone / weekGoal) * 100}%` }} /></div>
            <p className="text-xs font-semibold">{weekDone} / {weekGoal}</p>
          </div>
          <img src={mascot} alt="Kickboxing kid mascot" loading="lazy" width={1024} height={1024} className="absolute -bottom-4 -right-2 h-28 w-auto min-[380px]:right-2 min-[380px]:h-32" />
        </div>
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg">Drills Library</h2>
          <Link to="/app/library" className="text-sm font-semibold text-accent-text">See all</Link>
        </div>
        <CategoryTiles />
      </section>
    </div>
  );
}

