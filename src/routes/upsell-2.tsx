import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo";

import { UpsellOffer } from "@/components/UpsellOffer";

import { UPSELL2_IMG } from "@/lib/upsell-images";

export const Route = createFileRoute("/upsell-2")({
  head: () => ({
    meta: seo(
      "Personalized Self-Defense Academy System — Final Upgrade",
      "Your own personalized self-defense academy system, with your academy name, logo and colors applied to the app experience.",
    ),
  }),
  component: Upsell2Page,
});

function Upsell2Page() {
  return (
    <UpsellOffer
      eyebrow="Final upgrade"
      headline="Get a personalized self-defense academy system built around YOUR academy's name, logo and colors."
      image={UPSELL2_IMG}
      imageAlt="Personalized Self-Defense Academy System: your academy app with your logo and colors on tablet and phone"
      paragraphs={[
        "Your own personalized self-defense academy system, with your academy name, logo and colors applied to the app experience.",
        "Present a professional, branded drill library to your students and build your academy's identity in every class — for adults, women, teens and kids.",
      ]}
      checklist={[
        "Your Academy Name in the App",
        "Your Academy Logo Applied",
        "Your Academy Colors Applied",
        "Branded App Experience for Your Students",
        "Professional Drill Library Presentation",
        "Your Identity in Every Class",
        "For Adults, Women, Teens & Kids Classes",
        "Anti-Bullying Training Under Your Brand",
        "Mobile-Friendly Digital Access",
        "One-Time Payment",
      ]}
      price="$97.00"
    />
  );
}
