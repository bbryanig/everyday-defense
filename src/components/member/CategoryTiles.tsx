import { Link } from "@tanstack/react-router";
import { activities, categories } from "@/lib/activities";
import { categoryImage } from "@/lib/technique-image";

const SHORT: Record<string,string> = {};

export function CategoryTiles({ active }: { active?: string }) {
  return (
    <div className="-mx-3 flex snap-x gap-3 overflow-x-auto px-3 pb-3 min-[640px]:mx-0 min-[640px]:grid min-[640px]:grid-cols-3 min-[640px]:px-0 lg:grid-cols-5">
      {categories.map((c) => {
        const img = categoryImage(c, 1);
        const n = activities.filter((a) => a.category === c).length;
        const on = active === c;
        return (
          <Link
            key={c}
            to="/app/library"
            search={{ category: c }}
            className={`group relative w-40 shrink-0 snap-start overflow-hidden rounded-xl border bg-card transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md min-[640px]:w-auto ${on ? "border-primary ring-2 ring-primary" : ""}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover transition group-hover:scale-105" />
            <div className="border-t border-t-red/0 px-3 py-2.5" style={{ borderTop: "3px solid var(--red)" }}>
              <p className="text-sm font-bold leading-tight">{SHORT[c] ?? c}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{n} drills</p><span className="mt-1 inline-block rounded-full bg-red px-2 py-0.5 text-[9px] font-bold uppercase text-white">{activities.some(a=>a.category===c&&a.tier==="premium")?"Premium":"Basic"}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
