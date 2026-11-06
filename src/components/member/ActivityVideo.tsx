import { useState } from "react";
import { Lock, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { canWatchActivityVideo, selectActivityVideo, type DrillVideo } from "@/lib/drill-videos";

export function ActivityVideo({ id, category, premium }: { id: string; category: string; premium: boolean }) {
  const video = selectActivityVideo(id, category);
  if (!video) return null;
  if (!canWatchActivityVideo(video, premium)) {
    return <section className="border-y py-5" aria-label="Premium video"><p className="flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4" />Premium video demonstration</p></section>;
  }
  return <Demonstration key={video.videoId} video={video} />;
}

function Demonstration({ video }: { video: DrillVideo }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <section aria-label="Video Demonstration" className="space-y-3">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-ink">
        {playing ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <>
            {!failed && <img src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`} alt={video.title} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />}
            <div className="absolute inset-0 grid place-items-center">
              <Button size="icon" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`} className="h-14 w-14 rounded-full shadow-lg"><Play className="fill-current" /></Button>
            </div>
          </>
        )}
      </div>
      <div>
        <p className="eyebrow text-accent-text">{video.matchKind === "foundation" ? "Kickboxing Fundamentals" : "Technique Reference"}</p>
        <h2 className="mt-1 text-base">{video.title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{video.channel}</p>
      </div>
      <p className="rounded-xl border-l-2 border-destructive bg-muted/50 px-3 py-2 text-xs leading-relaxed text-muted-foreground"><strong className="font-semibold text-foreground">Note:</strong> This demo is not an exact match of the activity described below. Use it as a reference for how to perform the technique, then follow the activity’s own setup and steps.</p>
    </section>
  );
}