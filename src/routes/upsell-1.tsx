import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo";

import { UpsellOffer } from "@/components/UpsellOffer";

import { UPSELL1_IMG } from "@/lib/upsell-images";

export const Route = createFileRoute("/upsell-1")({
  head: () => ({
    meta: seo(
      "12-Week Self-Defense Class System — Special Offer",
      "A complete 12-week self-defense curriculum for instructors, with one full week for each training category in teaching order.",
    ),
  }),
  component: Upsell1Page,
});

function Upsell1Page() {
  return (
    <UpsellOffer
      eyebrow="One-time offer"
      headline="Your next 12 weeks of self-defense classes are already organized."
      image={UPSELL1_IMG}
      imageAlt="12-Week Self-Defense Class System: weekly class plan, student progress tracker and instructor with gloves"
      paragraphs={[
        "The 12-Week Self-Defense Class System gives instructors a complete curriculum with one full week for each training category, in teaching order — so you run structured classes for adults, women, teens and kids without planning every session from zero.",
        "Follow the weekly focus, open the linked drills from your library, and teach with confidence from week 1 to week 12.",
      ]}
      checklist={[
        "12 Weeks of Organized Self-Defense Classes",
        "One Full Week for Each Training Category",
        "Stance, Guard & Footwork Foundations",
        "Strikes, Kicks & Knee Strikes",
        "Grab Releases, Choke & Bear Hug Defenses",
        "Ground Defense & Get-Ups",
        "Partner Drills & Pad Rounds",
        "Real Scenarios: Robbery, Street & Home",
        "Anti-Bullying Weeks for Kids & Teens",
        "Lifetime Access",
      ]}
      price="$37.00"
    />
  );
}
