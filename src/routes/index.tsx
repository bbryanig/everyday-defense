import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, Users, BookOpen, Smartphone, ClipboardCheck, ArrowRight, Eye, MessageCircle, Footprints, Home, Lock, MapPin, Star } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { activities, programs } from "@/lib/content";
import { offer, checkoutReady } from "@/lib/offer";
import { salesImages as img } from "@/lib/sales-images";


const faqs = [
  ["What is PRACTICAL SELF-DEFENSE?", "It is a digital personal-safety education product with structured learning programs, practical activities, worksheets and fictional decision-making scenarios."],
  ["Who is it designed for?", "The product includes separate learning paths for adults, women and children ages 6–12, plus shared safety libraries for home, travel, digital and emergency planning."],
  ["Is there a dedicated program for women?", "Yes. Women's Personal Safety is a separate four-week learning path with its own lessons and activities."],
  ["Is there a program for children?", "Yes. Kids' Personal Safety is a six-week educational program for ages 6–12. A parent or guardian must participate. It is not a fighting course."],
  ["What is the difference between Basic and Premium?", "Basic includes 240 activities, balanced as 80 for each audience. Premium includes all 360 activities, balanced as 120 for each audience, plus three digital resources."],
  ["Are physical techniques taught?", "The curriculum emphasizes awareness, prevention, boundaries, safe disengagement and help-seeking. Any future physical demonstration must be reviewed by a qualified instructor before publication."],
  ["Are videos included?", "Only verified videos that have actually been produced and added will be shown. Lessons without a supplied recording are clearly identified; no placeholder video is presented as real."],
  ["Can I use it on a computer or phone?", "The desktop web experience is designed for modern browsers and the member area is mobile responsive."],
  ["Is this a physical product?", "No. PRACTICAL SELF-DEFENSE is a digital product."],
  ["Does the program guarantee personal safety?", "No. No educational program can guarantee protection in every situation. The material supports awareness and safer decision-making and does not replace emergency services or qualified instruction."],
];

function PurchaseAction({ tier }: { tier: "basic" | "premium" }) {
  const config = offer[tier];
  if (checkoutReady(config)) {
    return <a href={config.checkoutUrl!} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E0A82E] px-6 py-4 font-display text-base font-bold text-black shadow-lg transition hover:bg-[#C9920E]">{tier === "premium" ? "Get Complete Premium Access" : "Get Basic Access"} <ArrowRight className="h-5 w-5" /></a>;
  }
  return <button type="button" disabled className="w-full cursor-not-allowed rounded-xl bg-[#E0A82E]/70 px-6 py-4 font-display text-base font-bold text-black/70">Access Opening Soon</button>;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PRACTICAL SELF-DEFENSE | 300+ Self-Defense Drills, Safety Activities & Real-Life Scenarios" },
      { name: "description", content: "300+ self-defense drills, safety activities and real-life scenarios, with structured programs for adults, women and kids." },
      { property: "og:title", content: "PRACTICAL SELF-DEFENSE | 300+ Self-Defense Drills, Safety Activities & Real-Life Scenarios" },
      { property: "og:description", content: "Structured personal-safety programs and practical activities for adults, women and families." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

function SalesPage() {
  const categories = [
    { icon: Eye, title: "Awareness & Prevention", text: "Notice your surroundings, recognize warning signs and make informed everyday decisions.", src: img.awareness },
    { icon: MessageCircle, title: "Boundaries & Communication", text: "Practise clear communication, personal boundaries and non-confrontational responses.", src: img.boundaries },
    { icon: Footprints, title: "Movement & Safe Disengagement", text: "Understand personal space, exits, distance and ways to leave uncomfortable settings.", src: img.movement },
    { icon: Home, title: "Home, Travel & Public Safety", text: "Apply practical safety habits to familiar environments, journeys and public places.", src: img.homeTravel },
    { icon: Lock, title: "Digital & Emergency Preparedness", text: "Review privacy, trusted contacts, emergency information and family planning.", src: img.digitalEmergency },
    { icon: MapPin, title: "Real-Life Safety Scenarios", text: "Work through fictional situations and compare safer ways to seek support or leave.", src: img.scenarios },
  ];
  const audienceCards = [
    { title: "Adults", text: "An eight-week program for adult personal safety, awareness, boundaries and emergency preparation.", src: img.adults, alt: "Adults practising personal safety drills with an instructor" },
    { title: "Women", text: "A dedicated four-week path focused on women's personal safety, boundaries and everyday situations.", src: img.women, alt: "Women practising boundary and safe-exit drills with an instructor" },
    { title: "Kids Ages 6–12", text: "A six-week, age-appropriate educational program completed with a parent or guardian.", src: img.kids, alt: "Kids practising voice and posture in a safety class with parents present" },
    { title: "Parents & Families", text: "Shared safety resources that help families discuss trusted adults, routines and emergency plans.", src: img.families, alt: "Parents and kids learning family safety together in class" },
  ];
  const bonuses = [
    { title: "Personal Safety Planner", text: "A practical planner for everyday routines, trusted contacts, safety habits and weekly reviews.", src: img.bonusPlanner },
    { title: "Family Safety Workbook", text: "Parent-guided worksheets for trusted adults, child-friendly boundaries and family communication.", src: img.bonusWorkbook },
    { title: "30-Day Awareness Challenge", text: "Thirty short, low-risk activities to build observation, communication and planning habits.", src: img.bonusChallenge },
  ];
  const steps = [
    ["1", "Choose your path", "Start with the program built for adults, women or kids ages 6–12."],
    ["2", "Follow the weeks", "Short lessons, guided activities and knowledge checks, week by week."],
    ["3", "Build the habit", "Track progress and revisit the library whenever you need a refresher."],
  ];
  return (
    <div className="bg-[#F6EFE3] text-[#14110D]">
      <div className="whitespace-nowrap bg-[#14110D] px-2 py-2 text-center text-[9px] font-bold uppercase tracking-[0.1em] text-[#F6EFE3] sm:px-4 sm:py-2.5 sm:text-[11px] sm:tracking-[0.18em]"><span className="sm:hidden">Practical Safety Education · Adults · Women · Kids</span><span className="hidden sm:inline">Practical Personal Safety Education · Digital Access · Adults · Women · Kids</span></div>

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-6 text-center md:pb-14 md:pt-8">
        <p className="eyebrow text-[#9E2B1E]">Practical Self-Defense</p>
        <h1 className="mx-auto mt-3 max-w-4xl text-[29px] leading-[1.08] sm:text-5xl md:text-[52px] md:leading-[1.05]">
          <span className="text-[#C9920E]">300+</span> Self-Defense Drills, Safety Activities &amp; Real-Life Scenarios
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#6B6257] md:text-lg">
          Structured personal-safety programs, guided exercises and real-life scenarios — calm, practical and built for everyday life.
        </p>
        <div className="relative mx-auto mt-6 max-w-[620px]">
          <img src={img.hero} alt="Practical Self-Defense app on tablet and phone with printed workbooks" width="2048" height="1152" fetchPriority="high" decoding="async" className="mx-auto max-h-[240px] w-full rounded-3xl object-contain shadow-2xl sm:max-h-[340px] md:max-h-[360px]" />
          <span className="absolute -right-2 top-4 rotate-6 rounded-full bg-[#9E2B1E] px-4 py-2 font-display text-xs font-bold uppercase tracking-wide text-white shadow-lg sm:right-6">Bonuses Included</span>
        </div>
        <div className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2.5">
          {["300+ activities", "3 structured programs", "54 guided lessons", "Kids with a parent", "Phone, tablet & computer"].map((chip) => (
            <span key={chip} className="inline-flex items-center gap-1.5 rounded-full border border-[#14110D]/15 bg-white px-3.5 py-1.5 text-sm font-semibold"><Check className="h-4 w-4 text-[#C9920E]" />{chip}</span>
          ))}
        </div>
        <a href="#pricing" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E0A82E] px-8 py-4 font-display text-lg font-bold text-black shadow-lg transition hover:bg-[#C9920E] sm:mx-auto sm:w-auto sm:min-w-[420px]">Get Instant Access <ArrowRight className="h-5 w-5" /></a>
        <div className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#6B6257]">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#9E2B1E]" /> Prevention-first education</span>
          <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-[#9E2B1E]" /> Three separate learning paths</span>
          <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-[#9E2B1E]" /> Structured lessons and activities</span>
        </div>
      </section>

      <section id="inside" className="bg-[#14110D] px-5 py-16 text-[#F6EFE3] md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-[#E0A82E]">What's Inside</p>
          <h2 className="mt-3 text-3xl md:text-5xl">A Practical Safety Library, Organized for Real Life</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#F6EFE3]/70">Organized by audience, goal and everyday environment — not a random collection of disconnected tips.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <article key={c.title} className="overflow-hidden rounded-2xl bg-white text-[#14110D] shadow-xl">
              <img src={c.src} alt={c.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-top" />
              <div className="p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#F6EFE3] text-[#9E2B1E]"><c.icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-[#6B6257]">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-[#9E2B1E]">Who Is It For?</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Separate Learning Paths for Different Needs</h2>
          <p className="mt-5 text-lg text-[#6B6257]">Adults, women and children do not learn personal safety in exactly the same way. Each program has its own curriculum.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2">
          {audienceCards.map((card) => (
            <article key={card.title} className="overflow-hidden rounded-3xl bg-white shadow-xl">
              <img src={card.src} alt={card.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-top" />
              <div className="p-7"><h3 className="text-xl">{card.title}</h3><p className="mt-3 leading-relaxed text-[#6B6257]">{card.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-[#9E2B1E]">How It Works</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Simple to Start, Easy to Follow</h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {steps.map(([n, title, text]) => (
            <article key={n} className="rounded-2xl bg-[#F6EFE3] p-7 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#14110D] font-display text-xl font-bold text-[#E0A82E]">{n}</span>
              <h3 className="mt-5 text-lg">{title}</h3>
              <p className="mt-2 leading-relaxed text-[#6B6257]">{text}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
          {programs.map((p) => (
            <article key={p.id} className="rounded-2xl bg-[#14110D] p-7 text-[#F6EFE3]">
              <p className="eyebrow text-[#E0A82E]">{p.weeks.length} Weeks · {p.weeks.length * 3} Lessons</p>
              <h3 className="mt-3 text-xl">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F6EFE3]/70">{p.description}</p>
              <ul className="mt-5 space-y-2 text-sm">{p.objectives.slice(0, 3).map((o) => <li key={o} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E0A82E]" />{o}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-[#9E2B1E]">Premium Bonuses</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Three Extra Resources for Practical Planning</h2>
          <p className="mt-5 text-lg text-[#6B6257]">Premium includes three real digital resources that extend the learning experience.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {bonuses.map((b) => (
            <article key={b.title} className="overflow-hidden rounded-3xl bg-white shadow-xl">
              <div className="relative">
                <img src={b.src} alt={`${b.title} cover`} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
                <span className="absolute right-4 top-4 rounded-full bg-[#E0A82E] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-black shadow-lg">Bonus</span>
              </div>
              <div className="p-6"><p className="leading-relaxed text-[#6B6257]">{b.text}</p></div>
            </article>
          ))}
        </div>
        <img src={img.planner} alt="Personal safety planner and checklist" loading="lazy" decoding="async" className="mx-auto mt-10 aspect-[16/9] w-full max-w-4xl rounded-3xl object-cover shadow-xl" />
      </section>

      <section id="pricing" className="bg-[#14110D] px-5 py-16 text-[#F6EFE3] md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-[#E0A82E]">Choose Your Library</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Choose the Level of Access That Fits You</h2>
          <p className="mt-5 text-lg text-[#F6EFE3]/70">Both plans include all three audience paths. Premium unlocks the complete balanced collection and bonuses.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-7 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-8 text-[#14110D] shadow-xl">
            <p className="eyebrow text-[#6B6257]">Starter Library</p>
            <h3 className="mt-2 text-3xl">Basic Plan</h3>
            <p className="mt-3 text-[#6B6257]">A broad starting collection with balanced content for every audience.</p>
            <p className="mt-6 rounded-lg bg-[#F6EFE3] px-4 py-3 font-display text-sm font-bold uppercase">240 Practical Activities</p>
            <p className="mt-5 text-sm text-[#6B6257]">80 activities for adults / men · 80 for women · 80 for kids</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["All three structured learning programs", "Adult Personal Safety — 8 weeks", "Women's Personal Safety — 4 weeks", "Kids' Personal Safety — 6 weeks", "240 activities across all eight collections", "Searchable activity library and learning progress"].map((v) => <li key={v} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-[#C9920E]" />{v}</li>)}
            </ul>
            <div className="mt-8"><PurchaseAction tier="basic" /></div>
          </article>
          <article className="relative rounded-3xl border-2 border-[#E0A82E] bg-[#1E1A14] p-8 shadow-2xl">
            <p className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#9E2B1E] px-4 py-2 text-center text-xs font-bold uppercase tracking-wide text-white">Complete Collection</p>
            <p className="eyebrow text-[#E0A82E]">Premium</p>
            <h3 className="mt-2 text-3xl">Premium Plan</h3>
            <p className="mt-3 text-[#F6EFE3]/70">The complete activity library, with equal depth across all three audiences.</p>
            <p className="mt-6 rounded-lg bg-[#E0A82E] px-4 py-3 font-display text-sm font-bold uppercase text-black">360 Complete Activities</p>
            <p className="mt-5 text-sm text-[#F6EFE3]/70">120 activities for adults / men · 120 for women · 120 for kids</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Everything in Basic", "All 360 unique activities across eight collections", "Complete scenario and safety libraries", "Personal Safety Planner bonus", "Family Safety Workbook bonus", "30-Day Awareness Challenge bonus", "Full learning progress and activity completion"].map((v) => <li key={v} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-[#E0A82E]" />{v}</li>)}
            </ul>
            <div className="mt-8"><PurchaseAction tier="premium" /></div>
          </article>
        </div>
      </section>

      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-[#9E2B1E]">See Inside</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Preview the Actual Learning Structure</h2>
          <p className="mt-5 text-lg text-[#6B6257]">Real examples from the curriculum and activity library included in the product.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
          {programs.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl bg-white shadow-xl">
              <img src={p.id === "adult" ? img.adults : p.id === "women" ? img.women : img.kids} alt={p.name} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-top" />
              <div className="p-6">
                <p className="eyebrow text-[#9E2B1E]">{p.weeks.length}-Week Program</p>
                <h3 className="mt-2 text-lg">{p.name}</h3>
                <ul className="mt-4 space-y-2 text-sm text-[#6B6257]">{p.weeks.slice(0, 3).map((w) => <li key={w.week}><strong className="text-[#14110D]">Week {w.week}:</strong> {w.title}</li>)}</ul>
                <p className="mt-5 text-xs text-[#6B6257]">{activities.filter((a) => a.collection === p.id).length} activities in this program collection.</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2">
          {activities.filter((a) => a.tier === "basic").slice(0, 4).map((a) => (
            <article key={a.id} className="rounded-2xl bg-white p-5 shadow">
              <p className="eyebrow text-[#9E2B1E]">{a.audience} · {a.type}</p>
              <h3 className="mt-2 text-lg">{a.title}</h3>
              <p className="mt-2 text-sm text-[#6B6257]">{a.summary}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 text-center sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow"><BookOpen className="mx-auto h-7 w-7 text-[#9E2B1E]" /><h3 className="mt-3">54 Lessons</h3><p className="mt-2 text-sm text-[#6B6257]">18 weeks across three distinct programs.</p></div>
          <div className="rounded-2xl bg-white p-6 shadow"><ClipboardCheck className="mx-auto h-7 w-7 text-[#9E2B1E]" /><h3 className="mt-3">360 Activities</h3><p className="mt-2 text-sm text-[#6B6257]">Balanced equally across adults, women and kids.</p></div>
          <div className="rounded-2xl bg-white p-6 shadow"><Smartphone className="mx-auto h-7 w-7 text-[#9E2B1E]" /><h3 className="mt-3">Digital Learning</h3><p className="mt-2 text-sm text-[#6B6257]">Responsive on phone, tablet and computer.</p></div>
        </div>
      </section>

      {offer.guaranteeDays && offer.refundPolicyUrl ? (
        <section className="px-5 pb-16"><div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 text-center shadow-xl"><ShieldCheck className="mx-auto h-9 w-9 text-[#9E2B1E]" /><h2 className="mt-4 text-2xl">{offer.guaranteeDays}-Day Refund Guarantee</h2><p className="mt-3 text-[#6B6257]">Review the official refund terms before purchasing.</p><a className="mt-4 inline-block font-semibold text-[#9E2B1E] underline" href={offer.refundPolicyUrl}>Read Refund Policy</a></div></section>
      ) : null}

      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-[#9E2B1E]">Frequently Asked Questions</p><h2 className="mt-3 text-3xl md:text-5xl">Questions Before You Choose?</h2></div>
        <Accordion type="single" collapsible className="mx-auto mt-10 max-w-3xl rounded-2xl bg-[#F6EFE3] px-6">
          {faqs.map(([q, a], i) => <AccordionItem key={q} value={String(i)}><AccordionTrigger className="text-left">{q}</AccordionTrigger><AccordionContent className="leading-relaxed text-[#6B6257]">{a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </section>

      <section className="bg-[#14110D] px-5 py-16 text-center text-[#F6EFE3] md:py-20">
        <Star className="mx-auto h-8 w-8 text-[#E0A82E]" />
        <p className="eyebrow mt-4 text-[#E0A82E]">Practical Self-Defense</p>
        <h2 className="mx-auto mt-4 max-w-4xl text-3xl md:text-5xl">Build Better Personal Safety Habits, One Practical Lesson at a Time</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-[#F6EFE3]/70">Separate programs for adults, women and kids, with 300+ practical activities for everyday awareness and preparedness.</p>
        <a href="#pricing" className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E0A82E] px-8 py-4 font-display text-lg font-bold text-black shadow-lg transition hover:bg-[#C9920E] sm:mx-auto sm:w-auto sm:min-w-[420px]">Compare Basic and Premium <ArrowRight className="h-5 w-5" /></a>
      </section>

      <footer className="bg-[#F6EFE3] px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 text-sm text-[#6B6257] sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-display font-bold tracking-wide text-[#14110D]">PRACTICAL SELF-DEFENSE</p><p className="mt-1">Digital personal-safety education.</p></div>
          <div className="flex flex-wrap gap-4"><a href="/terms" className="hover:text-[#14110D]">Terms</a><a href="/privacy" className="hover:text-[#14110D]">Privacy</a>{offer.refundPolicyUrl && <a href={offer.refundPolicyUrl} className="hover:text-[#14110D]">Refund Policy</a>}</div>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-xs leading-relaxed text-[#6B6257]">Educational information only. This product does not guarantee protection, replace emergency services or replace qualified instruction. Children's content is designed for parent or guardian participation. Any physical self-defense demonstration requires qualified review before publication.</p>
      </footer>
    </div>
  );
}
