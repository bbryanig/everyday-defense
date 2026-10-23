import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext, useState } from "react";
import { ArrowLeft, CheckCircle2, Folder, Lock, Play } from "lucide-react";
import front from "@/assets/folder-front-kicks.jpg";
import round from "@/assets/folder-roundhouse-kicks.jpg";
import combo from "@/assets/folder-punch-kick-combos.jpg";
import pad from "@/assets/folder-pad-work.jpg";

const COVERS: Record<string, string> = { "Front Kicks": front, "Roundhouse Kicks": round, "Punch-Kick Combos": combo, "Pad Work": pad };
import videos from "@/data/videos.json";
import { AccessContext } from "@/lib/access-context";

export const VIDEO_CATEGORIES = ["Front Kicks", "Roundhouse Kicks", "Punch-Kick Combos", "Pad Work"];

export const Route = createFileRoute("/app/videos")({
  head: () => ({ meta: [
    { title: "Watch & Apply Drill Videos — Kids Kickboxing" },
    { name: "description", content: "Short Kids Kickboxing technique videos to watch and apply on the mats right away." },
    { property: "og:title", content: "Watch & Apply Drill Videos — Kids Kickboxing" },
    { property: "og:description", content: "Short Kids Kickboxing technique videos to watch and apply on the mats right away." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: VideosPage });

type Video = (typeof videos)[number];

function VideoCard({ v }: { v: Video }) {
  const [play, setPlay] = useState(false);
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border bg-card">
      <div className="relative aspect-video bg-ink">
        {play ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={`Play ${v.title}`}>
            <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt={v.title} loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-14 w-14 place-items-center rounded-full border border-primary-foreground/30 bg-primary text-accent-text-foreground shadow-lg transition group-hover:scale-110"><Play className="h-6 w-6 fill-current" /></span>
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base leading-tight">{v.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{v.setup}</p>
        <p className="eyebrow mt-3 text-accent-text">Apply on the mats</p>
        <ul className="mt-2 space-y-1.5 text-sm">
          {v.cues.map((c) => <li key={c} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />{c}</li>)}
        </ul>
        <Link to="/app/library" search={{ category: v.libraryCategory }} className="mt-auto pt-4 text-sm font-semibold text-accent-text">Related activities →</Link>
      </div>
    </article>
  );
}

function VideosPage() {
  const access = useContext(AccessContext);
  const [open, setOpen] = useState<string | null>(null);
  if (!access?.rewards) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <Lock className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-4 text-2xl">Drill Videos are a bonus</h1>
        <p className="mt-2 text-muted-foreground">Available with any approved purchase.</p>
      </div>
    );
  }
  if (open) {
    const list = videos.filter((v) => v.category === open);
    return (
      <div className="space-y-6">
        <button onClick={() => setOpen(null)} className="flex items-center gap-2 text-sm font-semibold text-accent-text"><ArrowLeft className="h-4 w-4" /> All folders</button>
        <div>
          <h1 className="text-2xl min-[380px]:text-3xl">{open}</h1>
          <p className="mt-1 text-muted-foreground">{list.length} videos</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((v) => <VideoCard key={v.id} v={v} />)}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl min-[380px]:text-3xl">Watch & Apply — Drill Videos</h1>
        <p className="mt-1 text-muted-foreground">Short technique videos you can watch and apply on the mats right away, with clear coaching cues for each one.</p>
        <p className="mt-2 text-xs text-muted-foreground">Videos are hosted on YouTube by their original creators. Always adapt to kids: strikes on pads and bags only, no head contact.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {VIDEO_CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => { setOpen(cat); window.scrollTo({ top: 0 }); }} className="group overflow-hidden rounded-xl border bg-card text-left">
            <div className="aspect-[3/2] overflow-hidden"><img src={COVERS[cat]} alt={cat} loading="lazy" width={992} height={672} className="h-full w-full object-cover transition group-hover:scale-105" /></div>
            <div className="flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-2"><Folder className="h-5 w-5 text-accent-text" /><h2 className="text-lg">{cat}</h2></div>
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-accent-text-foreground">{videos.filter((v) => v.category === cat).length} videos</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
