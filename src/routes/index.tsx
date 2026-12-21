import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, Eye, Footprints, Zap, Hand, Users, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { offer, checkoutReady } from "@/lib/offer";
import { salesImages as img } from "@/lib/sales-images";

// Structure and visual pattern follow Bryan's reference page
// (selfdefensewomanofficial.lovable.app), adapted for ALL audiences:
// adults, women, kids with parents, and families. Transparent hero mockup,
// red accent on cool off-white / deep petrol, condensed uppercase display type.

const display = "font-['Archivo',sans-serif] uppercase";
const RED = "#C1272D";
const DARK = "#0D1B23";
const DARK_CARD = "#15262F";
const LIGHT = "#EDF2F4";
const CARD_LIGHT = "#E7EEF1";
const INK = "#10222E";
const MUTED = "#52646F";

const faqs = [
  ["What is PRACTICAL SELF-DEFENSE?", "It is a digital personal-safety education product with structured learning programs, practical activities, worksheets and fictional decision-making scenarios for adults, women, teens and kids."],
  ["Who is it designed for?", "Everyone: separate learning paths for adults, women and children ages 6–12, plus shared safety libraries for families, home, travel, digital and emergency planning."],
  ["Is there a dedicated program for women?", "Yes. Women's Personal Safety is a separate four-week learning path with its own lessons and activities."],
  ["Is there a program for children?", "Yes. Kids' Personal Safety is a six-week educational program for ages 6–12. A parent or guardian must participate. It is not a fighting course."],
  ["What is the difference between Basic and Premium?", "Basic includes 240 activities, balanced as 80 for each audience. Premium includes all 360 activities, balanced as 120 for each audience, plus three bonus resources."],
  ["Are physical techniques taught?", "The curriculum emphasizes awareness, prevention, boundaries, safe disengagement and help-seeking. Any future physical demonstration must be reviewed by a qualified instructor before publication."],
  ["Are videos included?", "Only verified videos that have actually been produced and added will be shown. Lessons without a supplied recording are clearly identified; no placeholder video is presented as real."],
  ["Can I use it on a computer or phone?", "The web experience is designed for modern browsers and the member area is mobile responsive on phone, tablet and computer."],
  ["Is this a physical product?", "No. PRACTICAL SELF-DEFENSE is a digital product with instant access after purchase."],
  ["Does the program guarantee personal safety?", "No. No educational program can guarantee protection in every situation. The material supports awareness and safer decision-making and does not replace emergency services or qualified instruction."],
];

function PurchaseAction({ tier }: { tier: "basic" | "premium" }) {
  const config = offer[tier];
  const label = tier === "premium" ? "Get Complete Access" : "Choose Basic";
  const styles =
    tier === "premium"
      ? "bg-[#C1272D] text-white hover:bg-[#A51F26]"
      : "border-2 border-[#10222E]/25 bg-white text-[#10222E] hover:border-[#C1272D] hover:text-[#C1272D]";
  if (checkoutReady(config)) {
    return (
      <a href={config.checkoutUrl!} className={`flex w-full items-center justify-center gap-2 rounded-lg px-6 py-4 text-lg font-semibold tracking-wide transition ${display} ${styles}`}>
        {label} <ArrowRight className="h-5 w-5" />
      </a>
    );
  }
  return (
    <button type="button" disabled className={`w-full cursor-not-allowed rounded-lg px-6 py-4 text-lg font-semibold tracking-wide opacity-70 ${display} ${styles}`}>
      Access Opening Soon
    </button>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "300+ Self-Defense Drills, Safety Activities & Real-Life Scenarios for Adults, Women, Kids & Families" },
      { name: "description", content: "300+ ready-to-use self-defense drills, safety activities and real-life scenarios with structured programs for adults, women, teens and kids." },
      { property: "og:title", content: "300+ Self-Defense Drills, Safety Activities & Real-Life Scenarios" },
      { property: "og:description", content: "Structured personal-safety programs and practical activities for adults, women, teens and kids." },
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
    { icon: ShieldCheck, title: "300+ Drills, Scenarios & Activities", text: "A ready-to-use library of structured, varied and engaging self-defense drills and safety activities, without planning everything from zero." },
    { icon: Footprints, title: "Warm-Ups, Stance & Footwork", text: "Dynamic warm-ups, reaction games, fence position, guard and footwork to build a solid base in every session." },
    { icon: Zap, title: "Strikes, Kicks & Knees", text: "Step-by-step progressions for palm heels, elbows, hammer fists, groin kicks, knees and stomps, from basics to strong pad work." },
    { icon: Hand, title: "Grab, Choke & Bear Hug Escapes", text: "Wrist and clothing grabs, front and rear chokes, hair pulls, headlocks and bear hugs, taught safely with clear progressions." },
    { icon: Eye, title: "Ground Defense & Real Scenarios", text: "Safe falls, guard, mount escapes and stand-ups, plus awareness, verbal boundaries and parking lot or elevator scenarios." },
    { icon: Users, title: "Organized by Level & Audience", text: "Find drills fast for beginners to advanced, for adults, women, teens and kids, by duration and goal, and build the right session in minutes." },
  ];
  const audienceCards = [
    { title: "Adults", text: "An eight-week program for adult personal safety: awareness, boundaries, safe disengagement and emergency preparation, step by step." },
    { title: "Women", text: "A dedicated four-week path focused on women's personal safety, boundaries, confidence and everyday situations." },
    { title: "Kids Ages 6–12 With Parents", text: "A six-week, age-appropriate educational program completed together with a parent or guardian. Voice, posture, trusted adults and safe choices." },
    { title: "Teens", text: "Age-appropriate drills and scenarios for teenagers: awareness, boundaries, safe exits and confidence at school, online and in public." },
  ];
  const bonuses = [
    { n: 1, title: "Class Plans — Ready-to-Use Self-Defense Lesson Plans", text: "Structured templates for 45, 60 and 90-minute sessions: warm-up, stance, strikes, escapes, scenarios and a pad round finisher.", src: img.bonusPlanner, alt: "Instructor, woman and teen planning a class together in the gym with pads and gloves" },
    { n: 2, title: "Watch & Apply — Step-by-Step Technique Guides", text: "Clear demonstrations of strikes, kicks, grab releases, choke and bear hug defenses and ground escapes — with simple safety cues.", src: img.bonusChallenge, alt: "Instructor, woman and teen watching a technique demonstration together in the gym" },
    { n: 3, title: "Bonus Resources — Extra Tools for Better Practice", text: "Printable technique cards, weekly planners, safety checklists and progress sheets for adults, women, teens and kids.", src: img.bonusWorkbook, alt: "Instructor, woman and kid with technique cards and a checklist in the gym" },
  ];
  const seeInside = [
    { title: "Self-Defense Drill Cards", text: "See how each drill is organized with a clear objective, setup, steps, safety tips, level and duration.", src: img.adults, alt: "Instructor with drill cards teaching adults, a woman, a teen and a kid in the gym" },
    { title: "Complete Class Plan", text: "Preview a structured session: warm-up, stance and footwork, strikes, escapes, a scenario and a pad round.", src: img.women, alt: "Supervised ground escape class with adults and a teen practicing on the mats" },
    { title: "Technique Library", text: "Browse strikes, kicks, grab releases, choke and bear hug defenses, ground escapes and partner drills in one place.", src: img.kids, alt: "Woman striking pads held by a man while a teen and a kid train beside them" },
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
            Ready-to-Use Self-Defense Drills, Safety Activities &amp; Real-Life Scenarios
          </span>
        </h1>
        <p className={`mt-5 text-base font-semibold tracking-[0.14em] md:text-lg ${display}`}>For Adults, Women, Teens &amp; Kids</p>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: MUTED }}>
          Get instant access to organized drills, scenarios and class activities designed to help everyone build awareness, confidence and safer everyday habits, with structured programs for each audience.
        </p>
        <img
          src={img.hero}
          alt="300+ Self-Defense Drills library for adults, women, kids and families on book, laptop, tablet and phone"
          width="1400"
          height="630"
          fetchPriority="high"
          decoding="async"
          className="mx-auto mt-8 w-full max-w-[820px]"
        />
        <a href="#pricing" className={`mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C1272D] px-8 py-4 text-xl font-semibold tracking-wide text-white shadow-lg transition hover:bg-[#A51F26] sm:mx-auto sm:w-[460px] ${display}`}>
          Get My Self-Defense Drills Now
        </a>
        <p className="mt-4 text-sm" style={{ color: MUTED }}>
          Basic includes 240 activities · Premium includes the complete 360 collection and all bonuses
        </p>
      </section>
      <div className={`px-4 py-2.5 text-center text-xs font-semibold tracking-[0.18em] text-white sm:text-sm ${display}`} style={{ background: DARK }}>
        Special Offer • Instant Access After Purchase
      </div>

      {/* What's Inside */}
      <section id="inside" className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="What's Inside" title="What Will You Receive?" text="Everything you need to bring more structure, variety and confidence to personal safety practice for the whole family." />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <article key={c.title} className="rounded-xl border border-[#10222E]/10 bg-white p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full" style={{ background: CARD_LIGHT }}>
                <c.icon className="h-6 w-6 text-[#C1272D]" />
              </span>
              <h3 className={`mt-5 text-xl font-semibold leading-tight ${display}`}>{c.title}</h3>
              <p className="mt-3 leading-relaxed" style={{ color: MUTED }}>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Who Is This For */}
      <section className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="Who Is This For?" title="Built for Everyone Who Wants to Feel Safer" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
          {audienceCards.map((card) => (
            <article key={card.title} className="rounded-xl p-8" style={{ background: CARD_LIGHT }}>
              <h3 className={`text-2xl font-semibold text-[#C1272D] ${display}`}>{card.title}</h3>
              <p className="mt-3 text-lg leading-relaxed" style={{ color: MUTED }}>{card.text}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed" style={{ color: MUTED }}>
          This material is an independent personal-safety education resource. It does not replace qualified instruction, training safety rules or appropriate supervision.
        </p>
      </section>

      {/* Bonuses */}
      <section className="px-5 py-16 text-white md:py-20" style={{ background: DARK }}>
        <SectionHead dark eyebrow="Exclusive Bonuses" title="Get 3 Premium Bonuses Free" text="Included with the Premium Plan" />
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {bonuses.map((b) => (
            <article key={b.title} className="overflow-hidden rounded-xl border border-white/10" style={{ background: DARK_CARD }}>
              <img src={b.src} alt={b.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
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
            <p className="mt-3 leading-relaxed" style={{ color: MUTED }}>A ready-to-use collection for everyone who wants more structure and variety in personal safety practice.</p>
            <p className={`mt-6 rounded-lg px-4 py-3 text-center text-lg font-semibold ${display}`} style={{ background: CARD_LIGHT }}>240 Drills &amp; Activities</p>
            <p className={`mt-6 text-center text-5xl font-extrabold ${display}`}>$9.90</p>
            <p className="mt-2 text-center text-sm" style={{ color: MUTED }}>One-time payment · Lifetime access</p>
            <p className="mt-3 text-center text-sm" style={{ color: MUTED }}>80 for adults · 80 for women · 80 for kids</p>
            <ul className="mt-7 space-y-3">
              {["240 self-defense drills & activities", "Adult Personal Safety — 8 weeks", "Women's Personal Safety — 4 weeks", "Kids' Personal Safety — 6 weeks, with parents", "Drills by level & audience", "Printable digital material", "Lifetime access", "7-day money-back guarantee"].map((v) => (
                <li key={v} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#C1272D]" />{v}</li>
              ))}
            </ul>
            <div className="mt-8"><PurchaseAction tier="basic" /></div>
          </article>

          <article className="relative rounded-xl border-2 border-[#C1272D] p-8 text-white shadow-2xl" style={{ background: DARK }}>
            <p className={`absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C1272D] px-5 py-2 text-sm font-semibold tracking-wide text-white ${display}`}>Best Value — Most Popular</p>
            <p className={`mt-2 text-sm font-semibold tracking-[0.2em] text-[#C1272D] ${display}`}>Complete</p>
            <h3 className={`mt-2 text-3xl font-semibold ${display}`}>Premium Plan</h3>
            <p className="mt-3 leading-relaxed text-white/70">Everything in Basic plus the complete 360 collection and all Premium bonuses, for the whole family.</p>
            <p className={`mt-6 rounded-lg bg-[#C1272D] px-4 py-3 text-center text-lg font-semibold text-white ${display}`}>Complete 360 Collection + All Bonuses</p>
            <div className="mt-6 rounded-lg bg-white p-3">
              <img src={img.hero} alt="Complete self-defense drill library for adults, women, kids and families" loading="lazy" decoding="async" className="w-full" />
            </div>
            <p className="mt-5 text-center text-white/80">120 more activities and every bonus for US$10 more.</p>
            <p className={`mt-3 text-center text-5xl font-extrabold ${display}`}>$19.90</p>
            <p className="mt-2 text-center text-sm text-white/70">One-time payment · Lifetime access</p>
            <p className="mt-3 text-center text-sm text-white/70">120 activities for adults · 120 for women · 120 for kids</p>
            <ul className="mt-7 space-y-3">
              {["Everything in Basic", "All 360 drills, activities & scenarios", "Complete digital drill library", "Organized member area", "Strikes, escapes & ground defense", "Awareness & real-life scenarios", "Bonus: Ready-to-use class plans", "Bonus: Watch & Apply technique guides", "Bonus: Technique cards & planners", "Lifetime access", "7-day money-back guarantee"].map((v) => (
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
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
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

      {/* Intermediate CTA */}
      <section className="px-5 py-16 text-center text-white md:py-20" style={{ background: DARK }}>
        <h2 className={`mx-auto max-w-4xl text-4xl font-semibold leading-tight md:text-5xl ${display}`}>Bring More Confidence to Everyday Life</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">Get instant access to 300+ self-defense drills, safety activities and real-life scenarios for adults, women, teens and kids.</p>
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
          Explore the material and see how it fits you and your family. If it is not right for you, request a refund within seven days according to the applicable refund policy.
        </p>
        <p className={`mt-5 font-semibold tracking-[0.18em] text-[#C1272D] ${display}`}>7-Day Money-Back Guarantee</p>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="" title="Frequently Asked Questions" />
        <Accordion type="single" collapsible className="mx-auto mt-12 max-w-3xl">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={String(i)} className="mb-3 rounded-lg border-none px-6" style={{ background: CARD_LIGHT }}>
              <AccordionTrigger className="py-5 text-left text-base font-semibold">{q}</AccordionTrigger>
              <AccordionContent className="leading-relaxed" >
                <span style={{ color: MUTED }}>{a}</span>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-16 text-center text-white md:py-20" style={{ background: DARK }}>
        <h2 className={`mx-auto max-w-4xl text-4xl font-semibold leading-tight md:text-5xl ${display}`}>Transform Your Everyday <span className="block text-[#C1272D]">Self-Defense</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">More awareness. Better organization. Less guesswork, for adults, women, teens and kids.</p>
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
        <p className="mx-auto mt-6 max-w-4xl text-xs leading-relaxed">
          Educational information only. This product does not guarantee protection, replace emergency services or replace qualified instruction. Children's content is designed for parent or guardian participation.
        </p>
      </footer>
    </div>
  );
}
