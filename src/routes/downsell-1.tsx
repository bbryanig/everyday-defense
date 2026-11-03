import { createFileRoute } from "@tanstack/react-router";
import { FunnelOffer } from "@/components/FunnelOffer";
import img from "@/assets/downsell-4-week-starter-600.jpg";

const t = "Not ready for the complete 12-week system? Start with your next 4 weeks already organized.";
const d =
  "The 4-Week Kids Kickboxing Class Starter System gives you 12 ready-to-use class structures, with 3 organized classes per week.";

export const Route = createFileRoute("/downsell-1")({
  head: () => ({
    meta: [
      { title: "The 4-Week Kids Kickboxing Class Starter System — Last Chance Offer" },
      { name: "description", content: d },
      { property: "og:title", content: "The 4-Week Kids Kickboxing Class Starter System" },
      { property: "og:description", content: d },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <FunnelOffer
      o={{
        tag: "Wait — last chance",
        title: t,
        subtitle: d,
        image: img,
        bullets: [
          "4 Weeks of Organized Kids Kickboxing Classes",
          "12 Ready-to-Use Class Structures",
          "3 Classes Per Week",
          "Warm-Up & Movement Ideas",
          "Coordination & Reaction Activities",
          "Partner Challenges",
          "Instructor Technical Blocks",
          "Class-Ending Activities",
          "Mobile-Friendly Digital Access",
          "Lifetime Access",
        ],
        oldPrice: "$97",
        price: "$19.00",
      }}
    />
  ),
});
