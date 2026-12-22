import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, Eye, Footprints, Zap, Hand, Users, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { offer, checkoutReady } from "@/lib/offer";
import { salesImages as img } from "@/lib/sales-images";
import { reviewShots } from "@/lib/review-images";

// Structure and visual pattern follow Bryan's reference page
// (selfdefensewomanofficial.lovable.app), adapted for ALL audiences:
// adults, women, kids with parents, and families. Transparent hero mockup,
// red accent on cool off-white / deep petrol, condensed uppercase display type.

const display = "font-['Oswald',sans-serif] uppercase tracking-wide";
const RED = "#C1272D";
const DARK = "#0D1B23";
const DARK_CARD = "#15262F";
const LIGHT = "#EDF2F4";
const CARD_LIGHT = "#E7EEF1";
const INK = "#10222E";
const MUTED = "#52646F";

type CustomerReview = {
  name: string;
  quote: string;
  role?: string;
  shot: string;
};

// Only owner-supplied, authorized reviews of this product belong here.
// Owner confirmed these supplied screenshots belong to this product and authorized editing.
// Shortened for clarity: preserve the original claims; never invent techniques or identities.
const customerReviews: CustomerReview[] = [
  {
    name: "Coach Dan",
    shot: reviewShots.dan,
    quote: "My 7–10-year-olds were engaged throughout the whole class! Planning takes me 10 minutes now.",
  },
  {
    name: "Coaching team",
    shot: reviewShots.iron,
    quote: "Our kids program coaches all use the library now, and classes finally feel organized. Worth every cent.",
  },
  {
    name: "Jordan",
    shot: reviewShots.jordan,
    quote: "I run the Saturday kids class and never know what to plan. Used the defense drills this morning — zero stress. The printable cards are great!",
  },
];

const faqs = [
  ["How will I access the material?", "After purchase you get instant access to the digital member area on phone, tablet and computer."],
  ["Is this a physical product?", "No. It is a digital product with instant access after purchase. Nothing is shipped."],
  ["Is this a monthly subscription?", "No. It is a one-time payment with lifetime access to the plan you choose."],
  ["Can I use the drills in my classes?", "Yes. The material is built for instructors to use in their own self-defense classes for adults, women, teens and kids."],
  ["I'm new to teaching self-defense. Is this for me?", "Yes. Every drill includes objective, setup, steps, teaching tips, level and duration, and the class plans show you how to structure each session."],
  ["Who are the classes for?", "Adults, women, teens and kids ages 6–12 with a parent or guardian, each with structured programs and age-appropriate activities."],
  ["Are the drills safe for beginners?", "Yes. Drills are organized by level with clear progressions and safety cues, so you can adapt intensity to your students."],
  ["Can I print the drills?", "Yes. Printable digital material, technique cards, planners and checklists are included."],
  ["Do I need special equipment?", "Most drills need only basic gym equipment such as focus pads and gloves, and many activities need no equipment at all."],
  ["Does this replace a qualified instructor?", "No. This is an independent teaching and class-planning resource. It does not replace qualified instruction, professional judgment or your gym safety protocols."],
  ["Do I have a guarantee?", "Yes. You have a 7-day money-back guarantee according to the applicable refund policy."],
];

function PurchaseAction({ tier }: { tier: "basic" | "premium" }) {
  const config = offer[tier];
  const label = tier === "premium" ? "Get Complete Access Now" : "Choose Basic Plan";
  const styles =
    tier === "premium"
      ? "bg-[#C1272D] text-white hover:bg-[#A51F26]"
      : "border-2 border-[#10222E]/25 bg-white text-[#10222E] hover:border-[#C1272D] hover:text-[#C1272D]";
  if (checkoutReady(config)) {
    return (
      <a href={config.checkoutUrl!} className={`flex w-full flex-nowrap items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-4 text-base font-semibold tracking-wide transition md:text-lg ${display} ${styles}`}>
        {label}
      </a>
    );
  }
  return (
    <button type="button" disabled className={`flex w-full flex-nowrap cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-4 text-base font-semibold tracking-wide opacity-90 md:text-lg ${display} ${styles}`}>
      {label}
    </button>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "300+ MMA, Krav Maga & Self-Defense Drills for Instructors — Adults, Women, Teens & Kids" },
      { name: "description", content: "300+ ready-to-use MMA, Krav Maga and self-defense drills: warm-ups, stance, strikes, kicks, escapes, ground defense, pad rounds, real scenarios and anti-bullying for kids and teens." },
      { property: "og:title", content: "300+ MMA, Krav Maga & Self-Defense Drills, Escapes & Real Scenarios" },
      { property: "og:description", content: "Structured technical drill library and class plans for instructors teaching adults, women, teens and kids." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

function SectionHead({ eyebrow, title, text, dark = false }: { eyebrow: string; title: string; text?: string; dark?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={`text-sm font-semibold tracking-[0.22em] text-[#C1272D] ${display}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-4xl font-semibold leading-[1.05] md:text-5xl ${display} ${dark ? "text-white" : "text-[#10222E]"}`}>{title}</h2>
      {text ? <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-[#52646F]"}`}>{text}</p> : null}
    </div>
  );
}

function SalesPage() {
  const categories = [
    { icon: ShieldCheck, title: "300+ MMA, Krav Maga & Self-Defense Drills", text: "A ready-to-use technical library of structured drills, pad rounds, escapes and scenarios, without planning everything from zero." },
    { icon: Footprints, title: "Warm-Ups, Stance & Footwork", text: "Dynamic warm-ups, reaction games, fence position, guard and footwork to build a solid base in every session." },
    { icon: Zap, title: "Strikes, Kicks & Knees", text: "Step-by-step progressions for palm heels, elbows, hammer fists, groin kicks, knees and stomps, from basics to strong pad work." },
    { icon: Hand, title: "Grab, Choke & Bear Hug Escapes", text: "Wrist and clothing grabs, front and rear chokes, hair pulls, headlocks and bear hugs, taught safely with clear progressions." },
    { icon: Eye, title: "Anti-Bullying, Ground Defense & Real Scenarios", text: "Anti-bullying drills built specifically for kids and teens, safe falls, guard, mount escapes and stand-ups, plus robbery, street, parking lot and home scenarios with safe exits." },
    { icon: Users, title: "Organized by Level & Audience", text: "Find drills fast for beginners to advanced, for adults, women, teens and kids, by duration and goal, and build the right session in minutes." },
  ];
  const audienceCards = [
    { title: "Martial Arts & Krav Maga Instructors", text: "For instructors who want a complete self-defense program for adults, women, teens and kids, ready to run without building it from zero." },
    { title: "Gym & Fitness Studio Owners", text: "For gyms that want to launch self-defense classes or workshops and attract new students of every age." },
    { title: "Personal Trainers & Coaches", text: "For trainers who want to add safe, structured self-defense sessions to their services." },
    { title: "Schools, Companies & Community Programs", text: "For programs and workshops that need a consistent curriculum for the whole group." },
  ];
  const bonuses = [
    { n: 1, title: "Class Plans — Ready-to-Use Self-Defense Lesson Plans", text: "Structured templates for 45, 60 and 90-minute sessions: warm-up, stance, strikes, escapes, scenarios and a pad round finisher.", src: img.bonusPlanner, alt: "Instructor, woman and teen planning a class together in the gym with pads and gloves" },
    { n: 2, title: "Watch & Apply — Step-by-Step Technique Guides", text: "Clear demonstrations of strikes, kicks, grab releases, choke and bear hug defenses and ground escapes — with simple safety cues.", src: img.bonusChallenge, alt: "Instructor, woman and teen watching a technique demonstration together in the gym" },
    { n: 3, title: "Bonus Resources — Extra Tools for Better Classes", text: "Printable technique cards, weekly class planners, safety checklists and student progress sheets.", src: img.bonusWorkbook, alt: "Instructor, woman and kid with technique cards and a checklist in the gym" },
  ];
  const seeInside = [
    { title: "Self-Defense Drill Cards", text: "See how each drill is organized with a clear objective, setup, steps, teaching tips, level and duration.", src: img.adults, alt: "Instructor with drill cards teaching adults, a woman, a teen and a kid in the gym" },
    { title: "Complete Class Plan", text: "Preview a 60-minute class: warm-up, stance and footwork, strikes, escapes, a scenario and a pad round.", src: img.women, alt: "Supervised ground escape class with adults and a teen practicing on the mats" },
    { title: "Technique Library", text: "Browse strikes, kicks, grab releases, choke and bear hug defenses, anti-bullying drills for kids and teens, robbery escapes, ground escapes and partner drills in one place.", src: img.kids, alt: "Woman striking pads held by a man while a teen and a kid train beside them" },
  ];

  return (
    <div style={{ background: LIGHT, color: INK }}>
      {/* Top bar */}
      <div className={`px-4 py-2.5 text-center text-xs font-semibold tracking-[0.18em] text-white sm:text-sm ${display}`} style={{ background: DARK }}>
        Special Offer • Instant Access After Purchase
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-10 text-center md:pt-14">
        <h1 className={`font-extrabold leading-[1.02] ${display}`}>
          <span className="block text-7xl font-black leading-none text-[#C1272D] md:text-8xl">300+</span>
          <span className="mx-auto mt-3 block max-w-4xl text-4xl md:text-[52px] md:leading-[1.05]">
            Ready-to-Use Self-Defense Drills, Scenarios &amp; Class Activities
          </span>
        </h1>
        <p className={`mt-5 text-base font-semibold tracking-[0.14em] md:text-lg ${display}`}>Ready to Use in Your Classes</p>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: MUTED }}>
          Get instant access to organized MMA, Krav Maga and self-defense drills, pad rounds, escapes and scenarios designed to help instructors run professional classes for adults, women, teens and kids, including anti-bullying training for kids and teens, keep every student engaged and spend less time planning each session.
        </p>
        <img
          src={img.hero}
          alt="300+ Self-Defense Drills library for adults, women, kids and families on book, laptop, tablet and phone"
          width="1400"
          height="630"
          fetchPriority="high"
          decoding="async"
          className="mx-auto mt-8 w-full max-w-[720px]"
        />
        <a href="#pricing" className={`mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C1272D] px-8 py-4 text-xl font-semibold tracking-wide text-white shadow-lg transition hover:bg-[#A51F26] sm:mx-auto sm:w-[460px] ${display}`}>
          Get My Self-Defense Drills Now
        </a>
        <p className="mt-4 text-sm" style={{ color: MUTED }}>
          Basic includes 170+ activities · Premium includes the complete 360+ collection and all bonuses
        </p>
      </section>
      <div className={`border-y border-[#10222E]/10 px-4 py-2 text-center text-[11px] font-semibold tracking-[0.22em] sm:text-xs ${display}`} style={{ background: LIGHT, color: INK }}>
        Special Offer • Instant Access After Purchase
      </div>

      {/* What's Inside */}
      <section id="inside" className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="What's Inside" title="What Will You Receive?" text="Everything you need to bring more structure, variety and engagement to your self-defense classes." />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <article key={c.title} className="rounded-2xl border-l-4 border-[#C1272D] bg-white p-8 shadow-sm">
              <h3 className={`text-lg font-semibold leading-tight ${display}`}>{c.title}</h3>
              <p className="mt-4 leading-relaxed" style={{ color: MUTED }}>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Who Is This For */}
      <section className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="Who Is This For?" title="Built for Instructors Who Want Better Self-Defense Classes" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
          {audienceCards.map((card) => (
            <article key={card.title} className="rounded-xl p-8" style={{ background: CARD_LIGHT }}>
              <h3 className={`text-2xl font-semibold text-[#C1272D] ${display}`}>{card.title}</h3>
              <p className="mt-3 text-lg leading-relaxed" style={{ color: MUTED }}>{card.text}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed" style={{ color: MUTED }}>
          This material is an independent MMA, Krav Maga and self-defense teaching resource. It does not replace qualified instruction, training safety rules or appropriate supervision.
        </p>
      </section>

      {/* Bonuses */}
      <section className="px-5 py-16 text-white md:py-20" style={{ background: DARK }}>
        <SectionHead dark eyebrow="Exclusive Bonuses" title="Get 3 Premium Bonuses Free" text="Included with the Premium Plan" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {bonuses.map((b) => (
            <article key={b.title} className="overflow-hidden rounded-xl border border-white/10" style={{ background: DARK_CARD }}>
              <img src={b.src} alt={b.alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              <div className="p-7">
                <h3 className={`text-2xl font-semibold leading-tight ${display}`}>{b.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{b.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="Choose Your Self-Defense Library" title="Choose the Drill Library That Fits You" />
        <div className="mx-auto mt-14 grid max-w-5xl items-start gap-8 md:grid-cols-2">
          <article className="rounded-xl border border-[#10222E]/15 bg-white p-8">
            <p className={`text-sm font-semibold tracking-[0.2em] ${display}`} style={{ color: MUTED }}>Starter</p>
            <h3 className={`mt-2 text-3xl font-semibold ${display}`}>Basic Plan</h3>
            <p className="mt-3 leading-relaxed" style={{ color: MUTED }}>A ready-to-use collection for instructors who want more variety in their self-defense classes.</p>
            <p className={`mt-6 rounded-lg px-4 py-3 text-center text-lg font-semibold ${display}`} style={{ background: CARD_LIGHT }}>170+ Drills &amp; Activities</p>
            <p className={`mt-6 text-5xl font-extrabold ${display}`}>$9.90</p>
            <p className="mt-2 text-sm" style={{ color: MUTED }}>One-time payment · Lifetime access</p>
                        <ul className="mt-7 space-y-3">
              {["170+ Self-Defense Drills & Activities", "Watch & Apply Technique Videos", "12 Training Categories", "Drills by Level & Audience", "Anti-Bullying Drills for Kids & Teens", "Lifetime Access", "7-Day Money-Back Guarantee"].map((v) => (
                <li key={v} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#C1272D]" />{v}</li>
              ))}
            </ul>
            <div className="mt-8"><PurchaseAction tier="basic" /></div>
          </article>

          <article className="relative rounded-xl border-2 border-[#C1272D] p-8 text-white shadow-2xl" style={{ background: DARK }}>
            <p className={`absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C1272D] px-5 py-2 text-sm font-semibold tracking-wide text-white ${display}`}>Best Value — Most Popular</p>
            <p className={`mt-2 text-sm font-semibold tracking-[0.2em] text-[#C1272D] ${display}`}>Complete</p>
            <h3 className={`mt-2 text-3xl font-semibold ${display}`}>Premium Plan</h3>
            <p className="mt-3 leading-relaxed text-white/70">Everything in Basic plus the complete 360+ collection and all Premium bonuses.</p>
            <p className={`mt-6 rounded-lg bg-[#C1272D] px-4 py-3 text-center text-lg font-semibold text-white ${display}`}>Complete 360+ Collection + All Bonuses</p>
            <div className="mt-6 rounded-lg bg-white p-3">
              <img src={img.hero} alt="Complete self-defense drill library for adults, women, kids and families" loading="lazy" decoding="async" className="w-full" />
            </div>
            <p className="mt-5 text-lg font-bold text-[#C1272D]">Twice the activities for US$10 more.</p>
            <p className="mt-4 text-white/60 line-through">Was $67</p>
            <p className={`mt-1 text-5xl font-extrabold ${display}`}>$19.90</p>
            <p className="mt-2 text-sm text-white/70">One-time payment · Lifetime access</p>
            <ul className="mt-7 space-y-3">
              {["360+ Self-Defense Drills & Activities", "Watch & Apply Technique Videos", "Complete Digital Drill Library", "Organized Member Area", "Quick Class Builder", "Strikes, Escapes & Ground Defense", "Anti-Bullying for Kids & Teens & Real Scenarios", "Bonus: Ready-to-Use Class Plans", "Bonus: Watch & Apply Technique Videos", "Bonus: Technique Cards & Class Planners", "Student Progress Tracking", "Lifetime Access", "7-Day Money-Back Guarantee"].map((v) => (
                <li key={v} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#C1272D]" />{v}</li>
              ))}
            </ul>
            <div className="mt-8"><PurchaseAction tier="premium" /></div>
          </article>
        </div>
      </section>

      {/* See Inside */}
      <section className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="See Inside" title="Explore the Material Before You Buy" text="See examples of the drills, class plans and organized digital content included with your purchase." />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {seeInside.map(({ title, text, src, alt }) => (
            <article key={title} className="overflow-hidden rounded-xl border border-black/5" style={{ background: "#E7EEF1" }}>
              <img src={src} alt={alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              <div className="p-7">
                <h3 className={`text-2xl font-semibold leading-tight ${display}`}>{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Customer reviews: show only authentic, authorized content. */}
      {customerReviews.length > 0 && (
        <section aria-label="Customer reviews" className="bg-secondary px-5 py-16 text-foreground md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className={`text-sm font-semibold tracking-[0.22em] text-primary ${display}`}>What Instructors Are Saying</p>
            <h2 className={`mt-3 text-4xl font-semibold leading-[1.05] md:text-5xl ${display}`}>What Self-Defense Instructors Are Saying</h2>
            <p className="mt-4 text-sm text-muted-foreground">Customer feedback excerpts, edited for clarity.</p>
          </div>
          {customerReviews.length > 1 && <p className="mt-4 text-center text-sm text-muted-foreground md:hidden">Swipe to see more</p>}
          <div className="mx-auto mt-10 flex max-w-5xl snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
            {customerReviews.map((review) => (
              <figure key={`${review.name}:${review.quote}`} className="flex w-[85%] shrink-0 snap-center flex-col rounded-xl border border-border bg-card p-7 text-card-foreground shadow-sm md:w-auto">
                <img src={review.shot} alt={`Real customer message from ${review.name}`} loading="lazy" decoding="async" className="mb-5 w-full rounded-lg border border-border" />
                <blockquote className="flex-1 text-lg leading-relaxed">“{review.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className={`font-semibold ${display}`}>{review.name}</p>
                  {review.role && <p className="mt-1 text-sm text-muted-foreground">{review.role}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Intermediate CTA */}
      <section className="px-5 py-16 text-center text-white md:py-20" style={{ background: DARK }}>
        <h2 className={`mx-auto max-w-4xl text-4xl font-semibold leading-tight md:text-5xl ${display}`}>Bring More Confidence to Your Next Class</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">Get instant access to 300+ self-defense drills, scenarios and ready-to-use class activities for adults, women, teens and kids.</p>
        <a href="#pricing" className={`mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C1272D] px-8 py-4 text-xl font-semibold tracking-wide text-white transition hover:bg-[#A51F26] sm:mx-auto sm:w-[460px] ${display}`}>
          Get My Self-Defense Drills Now
        </a>
        <p className={`mt-4 text-sm tracking-[0.18em] text-white/60 ${display}`}>Special Offer • Instant Access After Purchase</p>
      </section>

      {/* Guarantee */}
      <section className="px-5 py-16 text-center md:py-20">
        <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-[#C1272D] text-white">
          <div>
            <ShieldCheck className="mx-auto h-8 w-8" />
            <p className={`mt-1 text-sm font-bold tracking-wide ${display}`}>7 Days</p>
          </div>
        </div>
        <h2 className={`mt-7 text-4xl font-semibold md:text-5xl ${display}`}>Try the Material Risk-Free</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: MUTED }}>
          Explore the material and see how it fits your self-defense class-planning needs. If it is not right for you, request a refund within seven days according to the applicable refund policy.
        </p>
        <p className={`mt-5 font-semibold tracking-[0.18em] text-[#C1272D] ${display}`}>7-Day Money-Back Guarantee</p>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="" title="Frequently Asked Questions" />
        <Accordion type="single" collapsible className="mx-auto mt-12 max-w-3xl">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={String(i)} className="border-b border-[#10222E]/15 px-1">
              <AccordionTrigger className={`py-4 text-left text-base font-semibold normal-case ${display}`}>{q}</AccordionTrigger>
              <AccordionContent className="leading-relaxed" >
                <span style={{ color: MUTED }}>{a}</span>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-16 text-center text-white md:py-20" style={{ background: DARK }}>
        <h2 className={`mx-auto max-w-4xl text-4xl font-semibold leading-tight md:text-5xl ${display}`}>Transform Your Everyday <span className="block text-[#C1272D]">Self-Defense Class</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">More variety. Better organization. Less time planning.</p>
        <a href="#pricing" className={`mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C1272D] px-8 py-4 text-xl font-semibold tracking-wide text-white transition hover:bg-[#A51F26] sm:mx-auto sm:w-[460px] ${display}`}>
          Get Instant Access Now
        </a>
        <p className="mt-4 text-sm text-white/60">Special Offer • Instant Access After Purchase</p>
      </section>

      {/* Footer */}
      <footer className="px-5 py-12 text-center" style={{ background: LIGHT, color: MUTED }}>
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="/terms" className="hover:text-[#10222E]">Terms of Use</a>
          <a href="/privacy" className="hover:text-[#10222E]">Privacy Policy</a>
          <a href="/refund" className="hover:text-[#10222E]">Refund Policy</a>
          <a href="/contact" className="hover:text-[#10222E]">Contact</a>
        </div>
        <p className="mt-6 text-sm">© 2026 Everyday Defense. All rights reserved.</p>
      </footer>
    </div>
  );
}
