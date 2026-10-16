import { Link } from "@tanstack/react-router";
import kicks from "@/assets/tile-kicks.jpg";
import punches from "@/assets/tile-punches.jpg";
import clinch from "@/assets/tile-clinch.jpg";
import games from "@/assets/tile-games.jpg";
import partner from "@/assets/tile-partner.jpg";
import plansImg from "@/assets/tile-plans.jpg";

const tiles = [
  { label: "Kicking Drills", img: kicks, category: "Kicks" },
  { label: "Punching Drills", img: punches, category: "Punches" },
  { label: "Kick Combos", img: clinch, category: "Kick Combinations" },
  { label: "Games & Challenges", img: games, category: "Games" },
  { label: "Partner Activities", img: partner, category: "Partner Drills" },
] as const;

export function CategoryTiles({ active }: { active?: string }) {
  const cls = (on: boolean) =>
    `group overflow-hidden rounded-xl border bg-card text-center transition hover:border-primary ${on ? "border-primary ring-2 ring-primary" : ""}`;
  return (
    <div className="-mx-3 flex snap-x gap-3 overflow-x-auto px-3 pb-3 min-[640px]:mx-0 min-[640px]:grid min-[640px]:grid-cols-3 min-[640px]:px-0 lg:grid-cols-6">
      {tiles.map((t) => (
        <Link key={t.label} to="/app/library" search={{ category: t.category }} className={`${cls(active === t.category)} w-36 shrink-0 snap-start min-[640px]:w-auto`}>
          <img src={t.img} alt={t.label} loading="lazy" width={320} height={320} className="aspect-[4/3] w-full object-contain p-2 transition group-hover:scale-105" />
          <p className="border-t px-2 py-2 text-sm font-semibold">{t.label}</p>
        </Link>
      ))}
      <Link to="/app/plans" className={`${cls(false)} w-36 shrink-0 snap-start min-[640px]:w-auto`}>
        <img src={plansImg} alt="Class plans" loading="lazy" width={320} height={320} className="aspect-[4/3] w-full object-contain p-2 transition group-hover:scale-105" />
        <p className="border-t px-2 py-2 text-sm font-semibold">Class Plans</p>
      </Link>
    </div>
  );
}
