import { createFileRoute } from "@tanstack/react-router";
import { useContext } from "react";
import { Award, Calendar, Eye, Flame, Handshake, Heart, Lightbulb, Lock, Shield, Sparkles, Star, Swords, Target, Users, Zap } from "lucide-react";
import { badges, rewardSystems, rewardIdeas } from "@/lib/rewards";
import { AccessContext } from "@/lib/access-context";

export const Route = createFileRoute("/app/rewards")({
  head: () => ({ meta: [
    { title: "Motivation & Rewards — Kids Kickboxing" },
    { name: "description", content: "Celebrate Kids Kickboxing student achievements and teamwork." },
    { property: "og:title", content: "Motivation & Rewards — Kids Kickboxing" },
    { property: "og:description", content: "Celebrate Kids Kickboxing student achievements and teamwork." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: RewardsPage });

const iconMap: Record<string, typeof Star> = {
  star: Star, calendar: Calendar, target: Target, zap: Zap, shield: Shield,
  users: Users, swords: Swords, flame: Flame, heart: Heart, handshake: Handshake,
  sparkles: Sparkles, eye: Eye,
};

function RewardsPage() {
  const access = useContext(AccessContext);

  if (!access?.rewards) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <Lock className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-4 text-2xl">Motivation & Rewards is an add-on</h1>
        <p className="mt-2 text-muted-foreground">
          12 achievement badges, 4 proven reward systems and ready-to-use motivation ideas that keep kids coming
          back and parents raving. This pack is part of the Motivation & Rewards add-on.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl min-[380px]:text-3xl">Motivation & Rewards</h1>
      <p className="mt-1 text-muted-foreground">
        Badges, reward systems and ideas that make your kids program the highlight of their week.
      </p>

      <h2 className="mt-8 flex items-center gap-2 text-lg min-[380px]:text-xl sm:mt-10"><Award className="h-5 w-5 shrink-0 text-accent-text" /> Achievement Badges</h2>
      <p className="mt-1 text-sm text-muted-foreground">Award these in your monthly badge ceremony. Each one has a clear, achievable standard.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => {
          const Icon = iconMap[b.icon] ?? Star;
          return (
            <div key={b.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-accent-text">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-semibold leading-tight">{b.name}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{b.description}</p>
              <p className="mt-3 rounded-lg bg-secondary p-2.5 text-xs"><span className="font-semibold">How to earn:</span> {b.howToEarn}</p>
            </div>
          );
        })}
      </div>

      <h2 className="mt-8 flex items-center gap-2 text-lg min-[380px]:text-xl sm:mt-10"><TrophyIcon /> Reward Systems</h2>
      <p className="mt-1 text-sm text-muted-foreground">Pick one system per age group and run it consistently — consistency beats complexity.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {rewardSystems.map((s) => (
          <div key={s.id} className="rounded-xl border border-border bg-card p-5">
            <span className="eyebrow text-accent-text">{s.bestFor}</span>
            <h3 className="mt-1 text-lg">{s.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
            <ul className="mt-3 space-y-1.5">
              {s.rules.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /> {r}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="mt-8 flex items-center gap-2 text-lg min-[380px]:text-xl sm:mt-10"><Lightbulb className="h-5 w-5 shrink-0 text-accent-text" /> Quick-Win Ideas</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rewardIdeas.map((idea) => (
          <div key={idea.title} className="rounded-xl border border-border bg-card p-4">
            <h3 className="font-semibold">{idea.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{idea.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrophyIcon() {
  return <Award className="h-5 w-5 text-accent-text" />;
}
