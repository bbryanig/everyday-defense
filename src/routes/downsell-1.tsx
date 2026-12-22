import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo";

import { UpsellOffer } from "@/components/UpsellOffer";

import { DOWNSELL1_IMG } from "@/lib/upsell-images";

export const Route = createFileRoute("/downsell-1")({
  head: () => ({
    meta: seo(
      "4-Week Self-Defense Kickstart System — Last Chance Offer",
      "A fast-track 4-week self-defense curriculum covering the core skills first, with each week linked to ready-to-use drills.",
    ),
  }),
  component: Downsell1Page,
});

function Downsell1Page() {
  return (
    <UpsellOffer
      eyebrow="Wait — last chance"
      headline="Not ready for the full 12-week system? Get your next 4 weeks of self-defense classes organized."
      image={DOWNSELL1_IMG}
      imageAlt="4-Week Self-Defense Kickstart System: weekly class plan, student progress tracker and instructor with gloves"
      paragraphs={[
        "The 4-Week Self-Defense Kickstart System is a fast-track curriculum covering the core skills first: stance and footwork, strikes, escapes, ground defense and real scenarios.",
        "Perfect to start teaching structured self-defense classes right away, with each week linked to ready-to-use drills from your library.",
      ]}
      checklist={[
        "4 Weeks of Organized Self-Defense Classes",
        "Core Skills First, in Teaching Order",
        "Stance, Guard & Footwork",
        "Strikes, Kicks & Knee Strikes",
        "Grab Releases & Wrist Escapes",
        "Ground Defense & Get-Ups",
        "Partner Drills & Pad Rounds",
        "Real Scenarios: Robbery, Street & Home",
        "Anti-Bullying Drills for Kids & Teens",
        "Lifetime Access",
      ]}
      price="$19.00"
    />
  );
}
