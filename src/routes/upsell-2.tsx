import { createFileRoute } from "@tanstack/react-router";
import { FunnelOffer } from "@/components/FunnelOffer";
import img from "@/assets/upsell2-custom-app-600.jpg";

const t = "Your Own Custom-Branded Kids Kickboxing App";
const d = "Get the coach app set up with your gym's name, logo and colors.";

export const Route = createFileRoute("/upsell-2")({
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
        tag: "Final upgrade",
        title: t,
        subtitle: "Impress parents and stand out: we set up the app with your gym's identity.",
        image: img,
        bullets: [
          "Your gym name, logo and brand colors",
          "Done-for-you setup by our team",
          "A professional experience for your coaches and parents",
          "We contact you by email after purchase to collect your details",
        ],
        oldPrice: "$297",
        price: "$99.90",
        note: "After purchase, check your email (including spam). We will ask for your logo, gym name and colors to start your setup.",
      }}
    />
  ),
});
