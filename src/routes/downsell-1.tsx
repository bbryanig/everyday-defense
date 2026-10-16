import { createFileRoute } from "@tanstack/react-router";
import { FunnelOffer } from "@/components/FunnelOffer";
import img from "@/assets/downsell-4-week-600.jpg";

const t = "4-Week Kids Kickboxing Fast-Track";
const d = "A focused 4-week plan to launch or refresh your kids Kickboxing classes quickly.";

export const Route = createFileRoute("/downsell-1")({
  head: () => ({
    meta: [
      { title: `${t} — Last Chance Offer` },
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
        tag: "Wait — last chance",
        title: t,
        subtitle: "Not ready for 12 weeks? Start with a focused 4-week plan and get your classes running with structure right away.",
        image: img,
        bullets: [
          "4 weeks of ready-to-follow class structure",
          "Fast start for new coaches or new groups",
          "Uses the activities already in your coach area",
          "Smaller commitment, same professional approach",
        ],
        oldPrice: "$97",
        price: "$29.90",
      }}
    />
  ),
});
