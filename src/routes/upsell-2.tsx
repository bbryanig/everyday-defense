import { createFileRoute } from "@tanstack/react-router";
import { FunnelOffer } from "@/components/FunnelOffer";
import img from "@/assets/upsell2-personalized-kickboxing-600.jpg";

const t =
  "Get a personalized Kids Kickboxing planning and organization system built around the way YOUR academy actually works.";
const d =
  "After your purchase, you'll complete a short academy setup form with information about your schedule, class duration, student age groups, available equipment, current challenges and goals. We'll use those details to organize a personalized digital system specifically for your program.";

export const Route = createFileRoute("/upsell-2")({
  head: () => ({
    meta: [
      { title: "Personalized Kids Kickboxing Academy System — Special Offer" },
      { name: "description", content: d },
      { property: "og:title", content: "Personalized Kids Kickboxing Academy System" },
      { property: "og:description", content: d },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <FunnelOffer
      o={{
        tag: "Final upgrade",
        title: t,
        subtitle: d,
        image: img,
        bullets: [
          "Personalized Academy Dashboard",
          "Custom Weekly Class Schedule",
          "Personalized Class Structure",
          "Custom 4-Week Implementation Plan",
          "Activity Recommendations Based on Your Program",
          "Engagement & Motivation Strategies",
          "Academy-Branded Planning Resources",
          "Personalized Implementation Walkthrough",
          "One Private Strategy Session",
          "Mobile-Friendly Digital Access",
        ],
        oldPrice: "$297",
        price: "$97.00",
        note: "After purchase, check your email (including spam). We will send your academy setup form to start building your personalized system.",
      }}
    />
  ),
});
