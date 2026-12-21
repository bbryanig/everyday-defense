import { Link } from "@tanstack/react-router";
import { CheckCircle2, ClipboardCheck, Clock, Eye, FileText, Footprints, Heart, Lock, MapPinned, MessageSquare, Route as RouteIcon, Sparkles, Users, type LucideIcon } from "lucide-react";
import { activityImages, canOpen, collectionLabel, type ActivityMeta } from "@/lib/content";
import { useAccess } from "@/lib/access-context";
import { useMemberState } from "@/lib/member-store";

const icons: Record<string, LucideIcon> = {
  "Awareness Drill": Eye,
  "Guided Exercise": Sparkles,
  "Communication Practice": MessageSquare,
  "Movement Practice": Footprints,
  Checklist: ClipboardCheck,
  Worksheet: FileText,
  "Planning Exercise": MapPinned,
  "Family Activity": Users,
  Scenario: RouteIcon,
};
export const activityIcon = (type: string) => icons[type] ?? Sparkles;

/** The lock is always derived from the verified purchase, on every surface. */
export function ActivityCard({ a }: { a: ActivityMeta }) {
  const access = useAccess();
  const state = useMemberState();
  const locked = !canOpen(a, access);
  const Icon = activityIcon(a.type);
  const imageUrl = activityImages[a.id]?.url;
  return (
    <Link
      to="/app/activity/$id"
      params={{ id: a.id }}
      className="group panel flex min-w-0 flex-col p-5 transition hover:-translate-y-0.5 hover:border-primary"
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${locked ? "bg-muted text-muted-foreground" : "bg-accent text-accent-text"}`}><Icon className="h-5 w-5" /></span>
        <span className="eyebrow min-w-0 truncate text-accent-text">{a.type}</span>
        <span className="flex shrink-0 items-center gap-1.5">
          {locked && <span className="flex items-center gap-1 rounded-full bg-ink px-2 py-1 text-[11px] font-semibold text-gold"><Lock className="h-3 w-3" /> Premium</span>}
          {state.completed.includes(a.id) && <CheckCircle2 className="h-4 w-4 text-accent-text" aria-label="Completed" />}
          {state.favorites.includes(a.id) && <Heart className="h-4 w-4 fill-accent-text text-accent-text" aria-label="Favorite" />}
        </span>
      </div>
      {imageUrl && <img src={imageUrl} alt={a.title} loading="lazy" decoding="async" className="mt-4 aspect-[4/3] w-full rounded-lg object-cover" />}
      <h3 className="mt-4 line-clamp-2 text-base leading-snug group-hover:text-accent-text">{a.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{a.summary}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4 text-xs">
        <span className="rounded-full bg-secondary px-2.5 py-1">{collectionLabel(a.collection)}{a.week ? ` · Week ${a.week}` : ""}</span>
        <span className="rounded-full bg-secondary px-2.5 py-1">{a.level}</span>
        <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1"><Clock className="h-3 w-3" />{a.duration} min</span>
      </div>
    </Link>
  );
}
