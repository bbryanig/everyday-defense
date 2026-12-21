import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, Eye, MessageCircle, Footprints, Home, Lock, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { activities, programs } from "@/lib/content";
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
  ["What is PRACTICAL SELF-DEFENSE?", "It is a digital personal-safety education product with structured learning programs, practical activities, worksheets and fictional decision-making scenarios for adults, women, kids and families."],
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
      { name: "description", content: "300+ ready-to-use self-defense drills, safety activities and real-life scenarios with structured programs for adults, women, kids and families." },
      { property: "og:title", content: "300+ Self-Defense Drills, Safety Activities & Real-Life Scenarios" },
      { property: "og:description", content: "Structured personal-safety programs and practical activities for adults, women, kids and families." },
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
    { icon: ShieldCheck, title: "300+ Drills, Activities & Scenarios", text: "A ready-to-use library of self-defense drills and safety activities for adults, women, kids and families, organized so you always know what to practice next." },
    { icon: Eye, title: "Awareness & Prevention", text: "Notice your surroundings, recognize warning signs and make informed everyday decisions before a situation escalates." },
    { icon: MessageCircle, title: "Boundaries & Communication", text: "Practice clear communication, personal boundaries and calm, non-confrontational responses for every age group." },
    { icon: Footprints, title: "Movement & Safe Disengagement", text: "Understand personal space, exits, distance and practical ways to leave uncomfortable settings safely." },
    { icon: Home, title: "Home, Travel & Public Safety", text: "Apply practical safety habits at home, on journeys and in public places, with routines the whole family can follow." },
    { icon: Lock, title: "Digital, Emergency & Real Scenarios", text: "Review privacy, trusted contacts and emergency planning, then work through real-life scenarios and safer choices." },
  ];
  const audienceCards = [
    { title: "Adults", text: "An eight-week program for adult personal safety: awareness, boundaries, safe disengagement and emergency preparation, step by step." },
    { title: "Women", text: "A dedicated four-week path focused on women's personal safety, boundaries, confidence and everyday situations." },
    { title: "Kids Ages 6–12 With Parents", text: "A six-week, age-appropriate educational program completed together with a parent or guardian. Voice, posture, trusted adults and safe choices." },
    { title: "Parents & Families", text: "Shared safety resources that help families discuss trusted adults, routines, meeting points and emergency plans together." },
  ];
  const bonuses = [
    { n: 1, title: "Personal Safety Planner", text: "A practical planner for everyday routines, trusted contacts, safety habits and weekly reviews for adults and families.", src: img.bonusPlanner, alt: "Adult man and woman filling in the Personal Safety Planner together" },
    { n: 2, title: "Family Safety Workbook", text: "Parent-guided worksheets for trusted adults, child-friendly boundaries and family communication, done together at home.", src: img.bonusWorkbook, alt: "Parents helping their child complete the Family Safety Workbook" },
    { n: 3, title: "30-Day Awareness Challenge", text: "Thirty short, low-risk daily activities to build observation, communication and planning habits for everyone.", src: img.bonusChallenge, alt: "Woman and adult man practicing an awareness and safe-exit drill in class" },
  ];
  const seeInside = [
    { program: programs.find((p) => p.id === "adult"), src: img.adults, alt: "Adults practicing personal safety drills with an instructor" },
    { program: programs.find((p) => p.id === "women"), src: img.women, alt: "Women practicing boundary and safe-exit drills with an instructor" },
    { program: programs.find((p) => p.id === "kids"), src: img.kids, alt: "Kids practicing voice and posture in a safety class with parents present" },
  ].filter((s): s is { program: (typeof programs)[number]; src: string; alt: string } => Boolean(s.program));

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
        <p className={`mt-5 text-base font-semibold tracking-[0.14em] md:text-lg ${display}`}>For Adults, Women, Kids &amp; Families</p>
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
        <SectionHead eyebrow="Who Is This For?" title="Built for Everyone Who Wants to Feel Safer" text="Adults, women and children do not learn personal safety in exactly the same way. Each audience has its own structured program." />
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
        <SectionHead dark eyebrow="Exclusive Bonuses" title="Get 3 Premium Bonuses Free" text="Included with the Premium Plan, for adults, women, kids and families." />
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {bonuses.map((b) => (
            <article key={b.title} className="overflow-hidden rounded-xl border border-white/10" style={{ background: DARK_CARD }}>
              <img src={b.src} alt={b.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              <div className="p-7">
                <p className={`text-sm font-semibold tracking-[0.2em] text-[#C1272D] ${display}`}>Free Bonus #{b.n}</p>
                <h3 className={`mt-2 text-2xl font-semibold leading-tight ${display}`}>{b.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{b.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="Choose Your Self-Defense Library" title="Choose the Library That Fits Your Family" text="Both plans include all three audience programs. Premium unlocks the complete balanced collection and every bonus." />
        <div className="mx-auto mt-14 grid max-w-5xl items-start gap-8 md:grid-cols-2">
          <article className="rounded-xl border border-[#10222E]/15 bg-white p-8">
            <p className={`text-sm font-semibold tracking-[0.2em] ${display}`} style={{ color: MUTED }}>Starter</p>
            <h3 className={`mt-2 text-3xl font-semibold ${display}`}>Basic Plan</h3>
            <p className="mt-3 leading-relaxed" style={{ color: MUTED }}>A ready-to-use collection for everyone who wants more structure and variety in personal safety practice.</p>
            <p className={`mt-6 rounded-lg px-4 py-3 text-center text-lg font-semibold ${display}`} style={{ background: CARD_LIGHT }}>240 Drills &amp; Activities</p>
            <p className="mt-4 text-center text-sm" style={{ color: MUTED }}>80 for adults · 80 for women · 80 for kids</p>
            <ul className="mt-7 space-y-3">
              {["240 self-defense drills & activities", "Adult Personal Safety — 8 weeks", "Women's Personal Safety — 4 weeks", "Kids' Personal Safety — 6 weeks, with parents", "Organized by audience, level and goal", "Searchable digital library, phone & computer", "Learning progress tracking"].map((v) => (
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
            <p className="mt-4 text-center text-sm text-white/70">120 activities for adults · 120 for women · 120 for kids</p>
            <ul className="mt-7 space-y-3">
              {["Everything in Basic", "All 360 drills, activities & scenarios", "Complete home, travel, digital & emergency libraries", "Bonus: Personal Safety Planner", "Bonus: Family Safety Workbook", "Bonus: 30-Day Awareness Challenge", "Full learning progress for every audience"].map((v) => (
                <li key={v} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#C1272D]" />{v}</li>
              ))}
            </ul>
            <div className="mt-8"><PurchaseAction tier="premium" /></div>
          </article>
        </div>
      </section>

      {/* See Inside */}
      <section className="px-5 py-16 text-white md:py-20" style={{ background: DARK }}>
        <SectionHead dark eyebrow="See Inside" title="Explore the Material Before You Buy" text="Real programs for adults, women and kids with parents: 54 guided lessons across 18 weeks, plus the full activity library." />
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {seeInside.map(({ program: p, src, alt }) => (
            <article key={p.id} className="overflow-hidden rounded-xl border border-white/10" style={{ background: DARK_CARD }}>
              <img src={src} alt={alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              <div className="p-7">
                <p className={`text-sm font-semibold tracking-[0.2em] text-[#C1272D] ${display}`}>{p.weeks.length}-Week Program</p>
                <h3 className={`mt-2 text-2xl font-semibold leading-tight ${display}`}>{p.name}</h3>
                <ul className="mt-4 space-y-2 text-white/70">
                  {p.weeks.slice(0, 3).map((w) => (
                    <li key={w.week}><strong className="text-white">Week {w.week}:</strong> {w.title}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-white/50">{activities.filter((a) => a.collection === p.id).length} activities in this program collection.</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Intermediate CTA */}
      <section className="px-5 py-16 text-center text-white md:py-20" style={{ background: DARK }}>
        <h2 className={`mx-auto max-w-4xl text-4xl font-semibold leading-tight md:text-5xl ${display}`}>Bring More Confidence to Everyday Life</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">Get instant access to 300+ self-defense drills, safety activities and real-life scenarios for adults, women, kids and families.</p>
        <a href="#pricing" className={`mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C1272D] px-8 py-4 text-xl font-semibold tracking-wide text-white transition hover:bg-[#A51F26] sm:mx-auto sm:w-[460px] ${display}`}>
          Get My Self-Defense Drills Now
        </a>
        <p className="mt-4 text-sm text-white/60">Basic includes 240 activities · Premium includes the complete 360 collection and all bonuses</p>
      </section>

      {/* Guarantee (only when actually configured) */}
      {offer.guaranteeDays && offer.refundPolicyUrl ? (
        <section className="px-5 py-16 text-center md:py-20">
          <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-[#C1272D] text-white">
            <div>
              <ShieldCheck className="mx-auto h-8 w-8" />
              <p className={`mt-1 text-sm font-bold tracking-wide ${display}`}>{offer.guaranteeDays} Days</p>
            </div>
          </div>
          <h2 className={`mt-7 text-4xl font-semibold md:text-5xl ${display}`}>Try the Material Risk-Free</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: MUTED }}>
            Explore the material and see how it fits your family. If it is not right for you, request a refund within {offer.guaranteeDays} days according to the applicable refund policy.
          </p>
          <a href={offer.refundPolicyUrl} className={`mt-5 inline-block font-semibold tracking-wide text-[#C1272D] underline ${display}`}>Read the Refund Policy</a>
        </section>
      ) : null}

      {/* FAQ */}
      <section className="px-5 py-16 md:py-20">
        <SectionHead eyebrow="Frequently Asked Questions" title="Questions Before You Choose?" />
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
        <h2 className={`mx-auto max-w-4xl text-4xl font-semibold leading-tight md:text-5xl ${display}`}>Transform Your Family's Personal Safety</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">More awareness. Better organization. Less guesswork, for adults, women, kids and families.</p>
        <a href="#pricing" className={`mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C1272D] px-8 py-4 text-xl font-semibold tracking-wide text-white transition hover:bg-[#A51F26] sm:mx-auto sm:w-[460px] ${display}`}>
          Get Instant Access Now
        </a>
        <p className="mt-4 text-sm text-white/60">Special Offer • Instant Access After Purchase</p>
      </section>

      {/* Footer */}
      <footer className="px-5 py-12 text-center text-white" style={{ background: DARK }}>
        <p className={`text-xl font-semibold tracking-wide ${display}`}>Practical Self-Defense</p>
        <p className="mt-2 text-sm text-white/60">Digital personal-safety education for adults, women, kids and families.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-white/70">
          <a href="/terms" className="hover:text-white">Terms</a>
          <a href="/privacy" className="hover:text-white">Privacy</a>
          {offer.refundPolicyUrl ? <a href={offer.refundPolicyUrl} className="hover:text-white">Refund Policy</a> : null}
        </div>
        <p className="mx-auto mt-8 max-w-4xl text-xs leading-relaxed text-white/45">
          Educational information only. This product does not guarantee protection, replace emergency services or replace qualified instruction. Children's content is designed for parent or guardian participation. Any physical self-defense demonstration requires qualified review before publication.
        </p>
      </footer>
    </div>
  );
}
