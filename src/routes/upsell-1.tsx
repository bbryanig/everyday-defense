import { createFileRoute } from "@tanstack/react-router";
import { FunnelOffer } from "@/components/FunnelOffer";
import img from "@/assets/upsell1-12-week-600.jpg";

const t = "12-Week Kids Kickboxing Mastery Curriculum";
const d = "A complete 12-week, week-by-week roadmap to run structured kids Kickboxing classes.";

export const Route = createFileRoute("/upsell-1")({
  head: () => ({
    meta: [
      { title: `${t} — Special Offer` },
      { name: "description", content: d },
      { property: "og:title", content: t },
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
        subtitle: "Stop planning class by class. Follow a proven 12-week progression from first stance to confident combinations.",
        image: img,
        bullets: [
          "12 weeks of structured progression, organized week by week",
          "Clear objectives for every week so kids see real improvement",
          "Builds on the activities you just unlocked",
          "Ideal for gyms, schools and after-school programs",
        ],
        oldPrice: "$197",
        price: "$49.90",
      }}
    />
  ),
});
