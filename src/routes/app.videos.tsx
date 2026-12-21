import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Lock, Play, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getActivity } from "@/lib/activities";
import { drillVideos, videoFolders, videosInFolder, type DrillVideo, type VideoFolder } from "@/lib/drill-videos";
import { memberHead } from "@/lib/member-head";
import { useAccess } from "@/lib/access-context";
import { PREMIUM_CHECKOUT_URL } from "@/lib/checkout";
import { activityImage } from "@/lib/activity-images";
export const Route = createFileRoute("/app/videos")({
  validateSearch: (search: Record<string, unknown>) => ({ folder: typeof search["folder"] === "string" && videoFolders.some((f) => f.id === search["folder"]) ? search["folder"] : undefined }),
  head: () => memberHead("Watch & Apply Drill Videos", "Step-by-step self-defense technique guides organized by category, with teaching cues and linked drills for instructors."),
  component: VideosPage,
});
function VideosPage() {
  const { folder: folderId } = Route.useSearch();
  const folder = videoFolders.find((f) => f.id === folderId);
  const access = useAccess();
  const unlocked = drillVideos.filter((v) => access.premium || v.tier === "basic").length;
  return (<div className="space-y-6">
    <header className="rounded-xl bg-ink p-6 text-ink-foreground sm:p-8"><p className="text-xs font-semibold uppercase text-red">Watch & Apply · {unlocked} unlocked of {drillVideos.length} guides</p><h1 className="mt-1 text-2xl sm:text-3xl">Drill Videos — Watch & Apply</h1><p className="mt-1 text-sm text-muted-foreground">Basic includes 170+ drills and guides. Premium unlocks the complete 360+ collection, all bonuses and every Watch & Apply guide.</p></header>
    {folder ? (<>
      <div className="flex flex-wrap items-center justify-between gap-3"><Button asChild variant="outline"><Link to="/app/videos" search={{ folder: undefined }}><ArrowLeft />All folders</Link></Button><p className="text-sm text-muted-foreground">{videosInFolder(folder).length} guides in this category</p></div>
      <h2 className="text-xl">{folder.title}</h2>
      <div className="grid items-start gap-5 md:grid-cols-2">{videosInFolder(folder).map((video) => <VideoCard key={video.videoId} video={video} folder={folder} locked={video.tier === "premium" && !access.premium} />)}</div>
    </>) : (<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{videoFolders.map((entry) => (
      <Link key={entry.id} to="/app/videos" search={{ folder: entry.id }} className="group overflow-hidden rounded-lg border bg-card transition hover:border-primary">
        <div className="relative aspect-[16/9] overflow-hidden bg-secondary"><img src={entry.cover} alt={entry.title} width={1280} height={720} className="h-full w-full object-cover" loading="lazy" /><span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-ink-foreground"><Video className="h-3.5 w-3.5" />{videosInFolder(entry).length} guides</span></div>
        <div className="flex items-center gap-3 p-4"><div className="min-w-0 flex-1"><h2 className="text-base">{entry.title}</h2><p className="mt-2 text-sm text-muted-foreground">{entry.summary}</p></div><ArrowRight className="h-5 w-5 shrink-0 text-accent-text" /></div>
      </Link>))}</div>)}
  </div>);
}
function VideoCard({ video, folder, locked }: { video: DrillVideo; folder: VideoFolder; locked: boolean }) {
  const related = video.relatedActivityId ? getActivity(video.relatedActivityId) : undefined;
  const [playing, setPlaying] = useState(false);
  return (<article className="overflow-hidden rounded-lg border bg-card">
    <div className="relative aspect-video bg-ink text-ink-foreground">{playing && !locked ? (
      <iframe src={`${video.embedUrl}&autoplay=1`} title={`${video.activityName} — Watch & Apply: ${video.title}`} className="absolute inset-0 h-full w-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
    ) : (<>
      <img src={activityImage(video.relatedActivityId) ?? folder.cover} alt={video.activityName} className={`h-full w-full object-cover ${locked ? "opacity-30 grayscale" : ""}`} loading="lazy" />
      {locked ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm font-semibold"><span className="grid h-12 w-12 place-items-center rounded-full bg-red"><Lock className="h-5 w-5" /></span>Premium guide — upgrade to open</span>
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play Watch & Apply video for ${video.activityName}`} className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm font-semibold"><span className="grid h-12 w-12 place-items-center rounded-full bg-red"><Play className="h-5 w-5" /></span>Watch & Apply guide</button>
      )}
    </>)}</div>
    <div className="space-y-4 p-4">
      <div><p className="text-xs font-semibold text-muted-foreground">{video.tier === "premium" && <span className="mr-2 rounded-full bg-red px-2 py-0.5 text-[10px] uppercase text-ink-foreground">Premium</span>}{video.channel} · {video.duration} min · {video.level}</p><h3 className="mt-1 text-base leading-snug">{video.activityName}</h3><p className="mt-1 text-sm text-muted-foreground">{video.title}</p></div>
      <p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground">Class setup: </span>{video.setup ?? folder.summary} Give every student clear space and start at a slow, controlled pace.</p>
      <div><p className="text-xs font-bold uppercase text-accent-text">Apply in class</p><ol className="mt-2 list-inside list-decimal space-y-2 text-sm">{(video.cues ?? folder.cues).map((cue) => <li key={cue}>{cue}</li>)}</ol></div>
      {related && !locked && (<div className="border-t pt-3"><p className="mb-2 text-xs font-semibold text-muted-foreground">Related drill</p><Link to="/app/activity/$id" params={{ id: related.id }} className="flex items-center justify-between gap-3 text-sm font-semibold text-accent-text">{related.name}<ArrowRight className="h-4 w-4 shrink-0" /></Link></div>)}
      {locked && <a href={PREMIUM_CHECKOUT_URL} className="btn-cta inline-flex !px-5 !py-2.5 text-sm">Upgrade to Premium</a>}
    </div></article>);
}
