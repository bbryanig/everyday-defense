import { createFileRoute } from "@tanstack/react-router";
import { FunnelOffer } from "@/components/FunnelOffer";
import img from "@/assets/upsell1-class-system-600-v5.jpg";

const t = "Your next 12 weeks of Kids Kickboxing classes are already organized.";
const d =
  "The 12-Week Kids Kickboxing Class System gives instructors a practical, ready-to-use structure for planning engaging Kids Kickboxing classes without starting from scratch every week.";

export const Route = createFileRoute("/upsell-1")({
  head: () => ({
    meta: [
      { title: "The 12-Week Kids Kickboxing Class System — Special Offer" },
      { name: "description", content: d },
      { property: "og:title", content: "The 12-Week Kids Kickboxing Class System" },
      { property: "og:description", content: d },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <FunnelOffer
      o={{
        tag: "One-time offer",
        title: t,
        subtitle:
          "The 12-Week Kids Kickboxing Class System gives instructors a practical, ready-to-use structure for planning engaging Kids Kickboxing classes without starting from scratch every week. Inside, you'll get 12 complete weeks of class organization with 3 ready-to-use classes per week — 36 classes in total. Each class combines your own Kickboxing instruction with structured warm-ups, movement activities, coordination drills, partner activities, engagement elements and class-ending challenges.",
        image: img,
        bullets: [
          "12 Weeks of Organized Kids Kickboxing Training",
          "36 Ready-to-Use Class Structures",
          "3 Classes Per Week",
          "Warm-Up & Movement Activities",
          "Coordination & Reaction Drills",
          "Partner Activities & Challenges",
          "Focus & Engagement Elements",
          "Week-by-Week Progression",
          "Easy Mobile Access",
          "Lifetime Access",
        ],
        oldPrice: "$197",
        price: "$49.90",
      }}
    />
  ),
});
