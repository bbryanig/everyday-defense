import { Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, Crown, Heart, Lock, Users } from "lucide-react";
import type { Activity } from "@/lib/activities";
import { techniqueImage } from "@/lib/technique-image";

export function ActivityCard({ a, fav, done, locked }: { a: Activity; fav?: boolean; done?: boolean; locked?: boolean }) {
  const img = techniqueImage(a);
  return (
    <Link
      to="/app/activity/$id"
      params={{ id: a.id }}
      className={`group flex flex-col overflow-hidden rounded-xl border bg-card transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg ${locked ? "border-dashed" : ""}`}
    >
      <div className="relative">
        <img src={img.src} alt={img.alt} loading="lazy" width={1024} height={768} className={`aspect-[16/9] w-full object-cover ${locked ? "opacity-60 grayscale" : ""}`} />
        <span className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide shadow ${a.tier === "premium" ? "bg-red text-ink-foreground" : "bg-card text-ink"}`}>
          {a.tier === "premium" ? <><Crown className="h-3 w-3" />Premium</> : "Basic"}
        </span>
        {locked && (
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-ink-foreground shadow-lg"><Lock className="h-5 w-5" /></span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 min-[380px]:p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="eyebrow text-accent-text">{a.category}</span>
          <span className="flex gap-1 text-muted-foreground">
            {done && <CheckCircle2 className="h-4 w-4 text-field" />}
            {fav && <Heart className="h-4 w-4 fill-red text-red" />}
          </span>
        </div>
        <h3 className="mt-2 line-clamp-2 text-lg leading-tight group-hover:text-primary">{a.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{a.objective}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4 text-xs">
          <span className="rounded-full bg-secondary px-2 py-1 font-medium text-secondary-foreground">{a.level}</span>
          <span className="rounded-full bg-secondary px-2 py-1 font-medium text-secondary-foreground">{a.ageGroup === "All Ages" ? "All Ages" : `Ages ${a.ageGroup}`}</span>
          <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 font-medium text-secondary-foreground"><Clock className="h-3 w-3" />{a.duration} min</span>
          <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 font-medium text-secondary-foreground"><Users className="h-3 w-3" />{a.studentsMin}–{a.studentsMax}</span>
        </div>
      </div>
    </Link>
  );
}
