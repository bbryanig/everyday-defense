import { createFileRoute } from "@tanstack/react-router";
import { FunnelOffer } from "@/components/FunnelOffer";
import product from "@/assets/get-everything-kids-kickboxing.jpg.asset.json";
import seal from "@/assets/special-offer-seal.png.asset.json";
import { finalOfferPricing } from "@/data/final-offer";

const title = "GET EVERYTHING – COMPLETE KIDS KICKBOXING SYSTEM AT ONE SPECIAL PRICE";
const description = "Unlock 100% access to the entire Kids Kickboxing platform, every curriculum, video drill, and coaching resource in one single, high-value lifetime package.";

export const Route = createFileRoute("/downsell-2")({
  head: () => ({
    meta: [
      { title: "Get Everything — Kids Kickboxing Complete Bundle | The Training Method" },
      { name: "description", content: description },
      { property: "og:title", content: "Get Everything — Complete Kids Kickboxing System" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: product.url },
      { name: "twitter:image", content: product.url },
      { name: "robots", content: "noindex" },
    ],
    links: [
      { rel: "preload", as: "image", href: product.url, fetchPriority: "high" },
      { rel: "preconnect", href: "https://checkout.hotmart.com" },
      { rel: "preconnect", href: "https://pay.hotmart.com" },
    ],
  }),
  component: () => (
    <FunnelOffer o={{
      tag: "SPECIAL FINAL OFFER · COMPLETE BUNDLE",
      warning: "🔥 Last chance — special offer · do not close or refresh this page",
      discount: `🔥 ${finalOfferPricing.discountPercent}% OFF today`,
      title,
      subtitle: description,
      intro: "Instead of upgrading piece by piece, get instant access to every tool created to make your children’s classes dynamic, structured, safe, and exciting:",
      image: product.url,
      seal: seal.url,
      oldPrice: `$${finalOfferPricing.referencePriceUsd.toFixed(2)}`,
      price: `$${finalOfferPricing.priceUsd.toFixed(2)}`,
      bullets: [
        "Full 338+ Kids Kickboxing Activity Library – Warm-ups, fundamentals, pad drills, partner games, and agility",
        "Complete 12-Week Class Mastery System – Progressive, week-by-week curriculum from beginner to advanced",
        "Fast-Track 4-Week Starter Program – Ready-to-teach class sequences for fast, hassle-free planning",
        "Watch & Apply Video Drill Collection – Short, focused video references across kicks, boxing combos, and pad work",
        "Interactive Weekly Class Planner – Drag, plan, and organize Monday–Sunday classes in minutes",
        "Custom Academy Branding System – Personalize the app with your own gym logo, academy name, and brand colors",
        "Student Progress & Skill Tracking – Monitor technique progression, attendance, and student milestones",
        "Printable Reward Badges & Certificates – Motivate students and increase retention with tangible recognition",
        "Interactive Class & Round Timer – Built-in audio cues for smooth pacing on the mats",
        "Universal Multi-Device Access – Instant access on smartphone, tablet, laptop, or desktop",
        "100% Unlimited Lifetime Access – One single payment with no monthly fees, renewals, or subscriptions",
      ],
    }} />
  ),
});