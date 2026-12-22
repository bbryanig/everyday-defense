import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarRange, Clock, Crown, Library, Quote, Sparkles, Video, Wand2 } from "lucide-react";
import { activities, categories } from "@/lib/activities";
import { useAccess } from "@/lib/access-context";
import { useStoredList } from "@/lib/member-store";
import { basicVideos, drillVideos } from "@/lib/drill-videos";
import { appImages, techniqueImage } from "@/lib/technique-image";
import { ExpansionHomeOffer } from "@/components/member/ExpansionOffer";
import { CategoryTiles } from "@/components/member/CategoryTiles";
import { Button } from "@/components/ui/button";
import { memberHead } from "@/lib/member-head";
import { useWeeklyPlan, WEEK_DAYS } from "@/lib/weekly-plan";
import { PREMIUM_CHECKOUT_URL } from "@/lib/checkout";

export const Route = createFileRoute("/app/")({
  head: () => memberHead("Instructor Dashboard", "Your self-defense drills, videos, class plans and weekly schedule in one place."),
  component: Dashboard,
});

const quotes=["Keep every student moving — nobody learns standing in line.","Praise effort out loud, correct technique quietly.","Short drills, lots of reps, strong boundaries.","Confidence is built one safe rep at a time.","Teach the why, not just the what."];

function Dashboard() {
  const access = useAccess();
  const done = useStoredList("completed");
  const recent = useStoredList("recent");
  const day = Math.floor(Date.now() / 86400000);
  const available = activities.filter((a) => access.premium || a.tier === "basic");
  const focus = categories[day % categories.length]!;
  const drill = available[day % available.length];
  const quote = quotes[day % quotes.length];
  const { plan: weeklyPlan } = useWeeklyPlan(access.email);
  const firstName = access.name?.split(" ")[0];
  const pct = Math.round((done.list.length / available.length) * 100);
  const today = new Date().getDay();
  const recentActs = recent.list.map((id) => activities.find((a) => a.id === id)).filter(Boolean).slice(0, 4);
  const videoCount = access.premium ? drillVideos.length : basicVideos.length;
  const programs = [{id:"curriculum-12-week",title:"12-Week Self-Defense Curriculum",detail:"12 weeks, one full week per category"},{id:"curriculum-4-week",title:"4-Week Fast-Track Curriculum",detail:"Core skills in 4 weeks"},{id:"adult",title:"Adult + Women Instructor Program",detail:"Adults and women, week by week"},{id:"kids",title:"Kids & Teens Anti-Bullying Program",detail:"Kids and teens, anti-bullying first"}];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl bg-ink text-ink-foreground">
        <img src={appImages.hero} alt="Instructor leading a self-defense class for adults, women, teens and kids" className="absolute inset-0 h-full w-full object-cover object-right opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/10" aria-hidden="true" />
        <div className="relative max-w-xl p-6 sm:p-8 lg:p-10">
          <p className="eyebrow text-ink-foreground opacity-80">Welcome back, {firstName ?? "Instructor"}</p>
          <h1 className="mt-2 text-3xl leading-[0.95] sm:text-5xl">Plan better classes.<br /><span className="text-primary-foreground/80">Keep every student moving.</span></h1>
          <p className="mt-3 text-sm opacity-85 sm:text-base">Find MMA, Krav Maga and self-defense drills, pad rounds, escapes and real scenarios for adults, women, teens and kids.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild size="lg"><Link to="/app/practice-builder"><Wand2 />Quick Class Builder</Link></Button>
            <Button asChild size="lg" variant="outline" className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground"><Link to="/app/library" search={{}}><Library />Browse Library</Link></Button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: Library, n: available.length, label: "Drills unlocked" },
          { icon: Video, n: videoCount, label: "Video demos" },
          { icon: CalendarRange, n: categories.length, label: "Training categories" },
          { icon: Sparkles, n: `${pct}%`, label: "Drills completed" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-card p-4">
            <s.icon className="h-5 w-5 text-accent-text" />
            <p className="mt-2 font-display text-3xl font-extrabold text-ink">{s.n}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <p className="flex items-center gap-2 rounded-lg border bg-card px-4 py-3 text-sm"><span className="h-2 w-2 rounded-full bg-field" />{access.monthly ? "Subscribed · Monthly updates active · " : ""}{access.premium ? "Premium Member — complete 360+ collection and all bonuses" : "Basic Member — 170+ drills"}</p>
      {!access.premium && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border-2 border-red/30 bg-card p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Crown className="mt-0.5 h-6 w-6 shrink-0 text-red" />
            <div>
              <p className="font-display text-lg font-extrabold uppercase text-ink">Upgrade to Premium</p>
              <p className="text-sm text-muted-foreground">360+ drills, Watch & Apply guides, every class plan and the full planning toolkit.</p>
            </div>
          </div>
          <a href={PREMIUM_CHECKOUT_URL} target="_blank" rel="noreferrer" className="btn-cta !bg-red !px-5 !py-3 text-sm">Unlock Premium</a>
        </div>
      )}

      <ExpansionHomeOffer />

      {programs.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {programs.map((program) => (
            <Button key={program.id} variant="outline" asChild className="h-auto min-h-24 justify-between whitespace-normal rounded-xl bg-card p-5 text-left shadow-sm">
              <Link to="/app/plan/$planId" params={{ planId: program.id }}>
                <span className="min-w-0"><span className="block text-[10px] font-bold uppercase text-red">YOUR PROGRAM</span><span className="mt-1 block font-display text-lg font-extrabold uppercase leading-tight text-ink">{program.title}</span><span className="mt-1 block text-xs font-normal text-muted-foreground">{program.detail}</span></span>
                <ArrowRight className="shrink-0" />
              </Link>
            </Button>
          ))}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        {drill && (() => { const img = techniqueImage(drill); return (
          <Link to="/app/activity/$id" params={{ id: drill.id }} className="group overflow-hidden rounded-xl border bg-card hover:border-primary lg:col-span-2 sm:grid sm:grid-cols-2">
            <img src={img.src} alt={img.alt} width={1024} height={768} className="aspect-[4/3] h-full w-full object-cover" />
            <div className="p-5">
              <p className="eyebrow text-red">Drill of the Day</p>
              <h2 className="mt-2 text-2xl leading-tight text-ink">{drill.name}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{drill.objective}</p>
              <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" />{drill.duration} min · {drill.ageGroup}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-text">Open drill <ArrowRight className="h-4 w-4" /></span>
            </div>
          </Link>
        ); })()}
        <div className="flex flex-col gap-4">
          <div className="rounded-xl bg-primary p-5 text-primary-foreground">
            <p className="text-xs font-semibold uppercase opacity-80">Today's Focus</p>
            <h2 className="mt-1 text-xl leading-tight">{focus}</h2>
            <Link to="/app/library" search={{ category: focus }} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">View drills <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="flex-1 rounded-xl border bg-card p-5">
            <Quote className="h-5 w-5 text-red" />
            <p className="mt-2 font-semibold leading-snug text-ink">{quote}</p>
            <p className="mt-1 text-xs text-muted-foreground">Instructor tip of the day</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg font-extrabold uppercase text-ink">This Week's Classes</p>
          <Button asChild variant="link" className="h-auto p-0 text-xs text-accent-text"><Link to="/app/weekly-plan">Edit My Weekly Plan</Link></Button>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
          {WEEK_DAYS.map((d, i) => {
            const isToday = (i + 1) % 7 === today;
            const plannedDay = weeklyPlan[d];
            return (
              <Link to="/app/weekly-plan" key={d} className={`min-w-0 rounded-md border p-2 ${plannedDay.rest ? "bg-secondary" : "bg-card"}`}>
                <p className={`w-fit text-[10px] font-semibold ${isToday ? "rounded-full bg-primary px-2 py-0.5 text-primary-foreground" : "text-muted-foreground"}`}>{d.slice(0, 3).toUpperCase()}</p>
                <p className="mt-2 break-words text-xs font-semibold">{plannedDay.rest ? "Off day" : plannedDay.title || "Class"}</p>
                {!plannedDay.rest && <p className="mt-1 text-[10px] text-muted-foreground">{plannedDay.time && `${plannedDay.time} · `}{plannedDay.duration} min</p>}
              </Link>
            );
          })}
        </div>
      </div>

      {recentActs.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg text-ink">Recently Viewed</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recentActs.map((a) => a && (
              <Link key={a.id} to="/app/activity/$id" params={{ id: a.id }} className="rounded-lg border bg-card p-3 text-sm font-semibold hover:border-primary">
                <span className="block text-[10px] font-bold uppercase text-muted-foreground">{a.category}</span>
                {a.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg text-ink">Training Categories</h2>
          <Link to="/app/library" search={{}} className="text-sm font-semibold text-accent-text">See all drills</Link>
        </div>
        <CategoryTiles />
      </section>
    </div>
  );
}
