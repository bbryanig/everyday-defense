import { createFileRoute } from "@tanstack/react-router";
import { Award, Flame, Heart, Trophy } from "lucide-react";
import { seo } from "@/lib/seo";
import { PageHeader, ProgressBar } from "@/components/member/Bits";
import { useMemberState } from "@/lib/member-store";
export const Route = createFileRoute("/app/rewards")({ head: () => ({ meta: seo("Motivation & Rewards — EVERYDAY DEFENSE", "Badges and milestones for your students.") }), component: RewardsPage });
function RewardsPage(){ const s=useMemberState(); const done=s.completed.length; const lessons=s.lessons.length;
 const badges=[{icon:Flame,label:"First Steps",need:1,have:done},{icon:Trophy,label:"Class Regular",need:10,have:done},{icon:Award,label:"Drill Master",need:50,have:done},{icon:Heart,label:"Instructor Favorite",need:5,have:s.favorites.length}];
 return (<div><PageHeader eyebrow="Motivation & Rewards" title="Badges & Milestones">Celebrate progress with your students. Badges unlock as drills and lessons are completed in the app.</PageHeader>
 <div className="panel mt-8 p-6"><p className="text-sm text-muted-foreground">Drills completed</p><p className="text-4xl font-bold">{done}</p><div className="mt-4"><ProgressBar percent={Math.min(100,Math.round(done/360*100))} label="Library completion" /></div><p className="mt-3 text-sm text-muted-foreground">{lessons} of 54 lessons completed</p></div>
 <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{badges.map(b=>(<div key={b.label} className={`panel p-6 text-center ${b.have>=b.need?"":"opacity-50"}`}><b.icon className="mx-auto h-10 w-10 text-primary" /><h3 className="mt-3 font-semibold">{b.label}</h3><p className="mt-1 text-sm text-muted-foreground">{Math.min(b.have,b.need)} / {b.need}</p><p className="mt-2 text-xs font-semibold">{b.have>=b.need?"Unlocked":"Locked"}</p></div>))}</div></div>); }
