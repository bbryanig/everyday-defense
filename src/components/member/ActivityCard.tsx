import { Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, Heart, Lock } from "lucide-react";
import type { Activity } from "@/lib/activities";
import { techniqueImage } from "@/lib/technique-image";
import { useAccess } from "@/lib/access-context";

export function ActivityCard({ a, fav, done, locked }: { a: Activity; fav?: boolean; done?: boolean; locked?: boolean }) {
  const access = useAccess();
  locked = a.tier === "premium" && !access.premium;
  return (
    <Link
      to="/app/activity/$id"
      params={{ id: a.id }}
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg"
    >
      {(() => { const img = techniqueImage(a); return <img src={img.src} alt={img.alt} loading="lazy" decoding="async" width={1024} height={640} className={`aspect-[16/9] w-full object-cover ${locked ? "opacity-50 grayscale" : ""}`} />; })()}
      <div className="flex flex-1 flex-col p-4 min-[380px]:p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <span className="min-w-0 eyebrow text-accent-text">{a.category}</span>
        <span className="flex shrink-0 gap-1 text-muted-foreground">
          {locked && <span className="flex items-center gap-1 text-xs text-gold"><Lock className="h-4 w-4" /> Premium</span>}
          {done && <CheckCircle2 className="h-4 w-4 text-accent-text" />}
          {fav && <Heart className="h-4 w-4 fill-accent-text text-accent-text" />}
        </span>
      </div>
      <h3 className="mt-2 line-clamp-2 text-base leading-tight group-hover:text-accent-text">{a.name}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{a.objective}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-4 text-xs">
        <span className="rounded-full bg-secondary px-2 py-1">{a.level}</span>
        <span className="rounded-full bg-secondary px-2 py-1">Ages {a.ageGroup}</span>
        <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1"><Clock className="h-3 w-3" />{a.duration} min</span>
      </div>
      </div>
    </Link>
  );
}
