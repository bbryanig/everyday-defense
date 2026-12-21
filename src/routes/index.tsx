import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, Users, BookOpen, Smartphone, ClipboardCheck, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { activities, programs } from "@/lib/content";
import { offer, checkoutReady } from "@/lib/offer";

const images = {
  hero: "/__l5e/assets-v1/fcb7e5f7-5f4c-4330-bc27-3ca1545933bd/psd-hero.webp",
  adults: "/__l5e/assets-v1/aa1771af-da7e-4b23-9b16-e4a290f6e11c/psd-aud-adults.webp",
  women: "/__l5e/assets-v1/a224af15-fb96-4b2c-a7c3-ecaf77452e76/psd-aud-women.webp",
  kids: "/__l5e/assets-v1/34e63f2f-9109-4573-b80e-dfbefd720359/psd-aud-kids.webp",
  families: "/__l5e/assets-v1/7e121357-b042-44f1-9227-d22730b6031c/psd-aud-families.webp",
  planner: "/__l5e/assets-v1/3036b6d9-0f01-4456-82cc-1a74339640a6/psd-bonus-planner.webp",
  workbook: "/__l5e/assets-v1/55705fc7-7c83-4b80-bf66-f2a245eb6918/psd-bonus-workbook.webp",
  challenge: "/__l5e/assets-v1/283d200e-b668-4b6d-b53e-65db75a287b7/psd-bonus-challenge.webp",
};

const faqs = [
  ["What is PRACTICAL SELF-DEFENSE?", "It is a digital personal-safety education product with structured learning programs, practical activities, worksheets and fictional decision-making scenarios."],
  ["Who is it designed for?", "The product includes separate learning paths for adults, women and children ages 6–12, plus shared safety libraries for home, travel, digital and emergency planning."],
  ["Is there a dedicated program for women?", "Yes. Women's Personal Safety is a separate four-week learning path with its own lessons and activities."],
  ["Is there a program for children?", "Yes. Kids' Personal Safety is a six-week educational program for ages 6–12. A parent or guardian must participate. It is not a fighting course."],
  ["What is the difference between Basic and Premium?", "Basic includes 240 activities, balanced as 80 for each audience. Premium includes all 360 activities, balanced as 120 for each audience, plus three digital resources."],
  ["Are physical techniques taught?", "The curriculum emphasizes awareness, prevention, boundaries, safe disengagement and help-seeking. Any future physical demonstration must be reviewed by a qualified instructor before publication."],
  ["Are videos included?", "Only verified videos that have actually been produced and added will be shown. Lessons without a supplied recording are clearly identified; no placeholder video is presented as real."],
  ["Can I use it on a computer or phone?", "The desktop web experience is designed for modern browsers and the member area is mobile responsive. Native iOS and Android app delivery is a separate implementation and store-release step."],
  ["Is this a physical product?", "No. PRACTICAL SELF-DEFENSE is a digital product."],
  ["Is this a monthly subscription?", "The new offer's billing and access terms will be displayed in the configured Hotmart checkout. Do not assume a subscription or lifetime access unless the checkout explicitly says so."],
  ["Does the program guarantee personal safety?", "No. No educational program can guarantee protection in every situation. The material supports awareness and safer decision-making and does not replace emergency services or qualified instruction."],
  ["Is there a refund guarantee?", "Any applicable refund terms must be confirmed and displayed in the Hotmart checkout. This page does not advertise an unverified guarantee."],
];

function PurchaseAction({ tier }: { tier: "basic" | "premium" }) {
  const config = offer[tier];
  if (checkoutReady(config)) {
    return <a href={config.checkoutUrl!} className="btn-cta w-full">{tier === "premium" ? "Get Complete Premium Access" : "Get Basic Access"} <ArrowRight className="h-4 w-4" /></a>;
  }
  return <button type="button" disabled className="w-full cursor-not-allowed rounded-lg border border-border bg-muted px-5 py-4 font-display text-sm font-bold text-muted-foreground">Checkout setup pending</button>;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PRACTICAL SELF-DEFENSE | 300+ Practical Drills & Safety Activities" },
      { name: "description", content: "Explore 300+ practical self-defense drills, personal safety exercises and real-life scenarios for adults, women and families." },
      { property: "og:title", content: "PRACTICAL SELF-DEFENSE | 300+ Practical Drills & Safety Activities" },
      { property: "og:description", content: "Structured personal-safety learning programs and practical activities for adults, women and families." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

function SalesPage() {
  const basicCount = activities.filter((a) => a.tier === "basic").length;
  const totalCount = activities.length;
  const categories = [
    ["Awareness & Prevention", "Notice your surroundings, recognize warning signs and make informed everyday decisions."],
    ["Boundaries & Communication", "Practise clear communication, personal boundaries and non-confrontational responses."],
    ["Movement & Safe Disengagement", "Understand personal space, exits, distance and ways to leave uncomfortable settings."],
    ["Home, Travel & Public Safety", "Apply practical safety habits to familiar environments, journeys and public places."],
    ["Digital & Emergency Preparedness", "Review privacy, trusted contacts, emergency information and family planning."],
    ["Real-Life Safety Scenarios", "Work through fictional situations and compare safer ways to seek support or leave."],
  ];
  const audienceCards = [
    { title: "Adults", text: "An eight-week program for adult personal safety, awareness, boundaries and emergency preparation.", src: images.adults, alt: "Adult personal-safety learning" },
    { title: "Women", text: "A dedicated four-week path focused on women's personal safety, boundaries and everyday situations.", src: images.women, alt: "Women's personal-safety learning" },
    { title: "Kids Ages 6–12", text: "A six-week, age-appropriate educational program completed with a parent or guardian.", src: images.kids, alt: "Children learning personal safety with adult supervision" },
    { title: "Parents & Families", text: "Shared safety resources that help families discuss trusted adults, routines and emergency plans.", src: images.families, alt: "Family personal-safety learning" },
  ];
  const bonuses = [
    { title: "Personal Safety Planner", text: "A practical planner for everyday routines, trusted contacts, safety habits and weekly reviews.", src: images.planner },
    { title: "Family Safety Workbook", text: "Parent-guided worksheets for trusted adults, child-friendly boundaries and family communication.", src: images.workbook },
    { title: "30-Day Awareness Challenge", text: "Thirty short, low-risk activities to build observation, communication and planning habits.", src: images.challenge },
  ];
  return (
    <div className="bg-background text-foreground">
      <div className="bg-ink px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink-foreground">Practical Personal Safety Education · Digital Access</div>

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 text-center md:pb-20 md:pt-20">
        <p className="eyebrow text-accent-text">PRACTICAL SELF-DEFENSE</p>
        <h1 className="mx-auto mt-5 max-w-5xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
          <span className="text-primary">300+</span> Practical Self-Defense Drills, Techniques &amp; Real-Life Safety Activities
        </h1>
        <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Practical personal-safety training for adults, women and families. Explore structured learning paths, guided exercises, useful checklists and real-life decision-making scenarios.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#pricing" className="btn-cta">Explore the Plans <ArrowRight className="h-4 w-4" /></a>
          <a href="#inside" className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-6 py-4 font-display text-sm font-bold hover:border-primary">See What's Included</a>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <img src={images.hero} alt="PRACTICAL SELF-DEFENSE digital product shown across devices and learning materials" width="1280" height="960" fetchPriority="high" decoding="async" className="mx-auto w-full rounded-2xl" />
        </div>
        <div className="mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent-text" /> Prevention-first education</span>
          <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-accent-text" /> Three separate learning paths</span>
          <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-accent-text" /> Structured lessons and activities</span>
        </div>
      </section>

      <section id="inside" className="border-y bg-secondary/60 px-5 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent-text">What's Inside</p>
          <h2 className="mt-3 text-3xl md:text-5xl">A Practical Safety Library, Organized for Real Life</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Explore practical learning material organized by audience, goal and everyday environment — not a random collection of disconnected tips.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(([title, text]) => <article key={title} className="rounded-xl border border-border bg-card p-7 shadow-card"><span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-accent-text"><ShieldCheck className="h-5 w-5" /></span><h3 className="mt-5 text-lg">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></article>)}
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent-text">Who Is It For?</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Separate Learning Paths for Different Needs</h2>
          <p className="mt-5 text-lg text-muted-foreground">Adults, women and children do not learn personal safety in exactly the same way. Each program has its own curriculum and age-appropriate activities.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2">
          {audienceCards.map((card) => <article key={card.title} className="overflow-hidden rounded-2xl border bg-card shadow-card"><img src={card.src} alt={card.alt} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" /><div className="p-7"><h3 className="text-xl">{card.title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{card.text}</p></div></article>)}
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-ink-foreground">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-gold">Structured Programs</p>
          <h2 className="mt-3 text-3xl md:text-5xl">A Clear Program, Week by Week</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">Each learning path has its own lessons, weekly objectives, guided activities and progress tracking.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
          {programs.map((p) => <article key={p.id} className="rounded-xl border border-ink-soft bg-ink-soft p-7"><p className="eyebrow text-gold">{p.weeks.length} Weeks · {p.weeks.length * 3} Lessons</p><h3 className="mt-3 text-xl">{p.name}</h3><p className="mt-3 text-sm leading-relaxed text-ink-muted">{p.description}</p><ul className="mt-5 space-y-2 text-sm">{p.objectives.slice(0,3).map((o) => <li key={o} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{o}</li>)}</ul></article>)}
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent-text">Premium Bonuses</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Three Extra Resources for Practical Planning</h2>
          <p className="mt-5 text-lg text-muted-foreground">Premium includes three real digital resources that extend the learning experience.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {bonuses.map((b) => <article key={b.title} className="overflow-hidden rounded-xl border bg-card shadow-card"><img src={b.src} alt={b.title} loading="lazy" decoding="async" className="aspect-square w-full object-cover" /><div className="p-6"><h3 className="text-lg">{b.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p></div></article>)}
        </div>
      </section>

      <section id="pricing" className="border-y bg-secondary/60 px-5 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent-text">Choose Your Library</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Choose the Level of Access That Fits You</h2>
          <p className="mt-5 text-lg text-muted-foreground">Both plans include all three audience paths. Premium unlocks the complete balanced activity collection and bonuses.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-7 md:grid-cols-2">
          <article className="rounded-2xl border bg-card p-8 shadow-card">
            <p className="eyebrow text-muted-foreground">Starter Library</p>
            <h3 className="mt-2 text-3xl">Basic Plan</h3>
            <p className="mt-3 text-muted-foreground">A broad starting collection with balanced content for every audience.</p>
            <p className="mt-6 rounded-lg bg-secondary px-4 py-3 font-display text-sm font-bold uppercase">{basicCount}+ Practical Activities</p>
            <p className="mt-5 text-sm text-muted-foreground">80 activities for adults / men · 80 for women · 80 for kids</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["All three structured learning programs","Adult Personal Safety — 8 weeks","Women's Personal Safety — 4 weeks","Kids' Personal Safety — 6 weeks","240 activities across all eight collections","Searchable activity library and learning progress","Digital access after verified purchase"].map((v) => <li key={v} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-accent-text" />{v}</li>)}
            </ul>
            <div className="mt-8"><PurchaseAction tier="basic" /></div>
          </article>
          <article className="relative rounded-2xl border-2 border-primary bg-ink p-8 text-ink-foreground shadow-2xl">
            <p className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-2 text-center text-xs font-bold uppercase tracking-wide text-primary-foreground">Complete Collection</p>
            <p className="eyebrow text-gold">Premium</p>
            <h3 className="mt-2 text-3xl">Premium Plan</h3>
            <p className="mt-3 text-ink-muted">The complete activity library, with equal depth across all three audiences.</p>
            <p className="mt-6 rounded-lg bg-gold px-4 py-3 font-display text-sm font-bold uppercase text-ink">{totalCount}+ Complete Activities</p>
            <p className="mt-5 text-sm text-ink-muted">120 activities for adults / men · 120 for women · 120 for kids</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Everything in Basic","All 360 unique activities across eight collections","Complete scenario and safety libraries","Personal Safety Planner bonus","Family Safety Workbook bonus","30-Day Awareness Challenge bonus","Full learning progress and activity completion"].map((v) => <li key={v} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-gold" />{v}</li>)}
            </ul>
            <div className="mt-8"><PurchaseAction tier="premium" /></div>
          </article>
        </div>
        <p className="mx-auto mt-7 max-w-3xl text-center text-xs text-muted-foreground">Prices, checkout destinations, access duration and refund terms will appear once the new Hotmart offer configuration is approved. No old product checkout is used.</p>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent-text">See Inside</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Preview the Actual Learning Structure</h2>
          <p className="mt-5 text-lg text-muted-foreground">These are examples from the curriculum and activity library being delivered — not invented testimonials or fabricated application screenshots.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
          {programs.map((p) => <article key={p.id} className="rounded-xl border bg-card p-6 shadow-card"><p className="eyebrow text-accent-text">{p.weeks.length}-Week Program</p><h3 className="mt-2 text-lg">{p.name}</h3><ul className="mt-4 space-y-2 text-sm text-muted-foreground">{p.weeks.slice(0,3).map((w) => <li key={w.week}><strong className="text-foreground">Week {w.week}:</strong> {w.title}</li>)}</ul><p className="mt-5 text-xs text-muted-foreground">{activities.filter((a) => a.collection === p.id).length} activities in this program collection.</p></article>)}
        </div>
        <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2">
          {activities.filter((a) => a.tier === "basic").slice(0,4).map((a) => <article key={a.id} className="rounded-xl border bg-secondary/50 p-5"><p className="eyebrow text-accent-text">{a.audience} · {a.type}</p><h3 className="mt-2 text-lg">{a.title}</h3><p className="mt-2 text-sm text-muted-foreground">{a.summary}</p></article>)}
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-ink-foreground">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow text-gold">Built Around Practical Learning</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Clear Lessons. Useful Activities. Safety-First Education.</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">The product is organized around separate audiences, structured weekly learning and practical exercises. We show the actual material rather than invented customer stories or unverified results.</p>
          <div className="mt-9 grid gap-4 text-left sm:grid-cols-3">
            <div className="rounded-xl border border-ink-soft bg-ink-soft p-5"><BookOpen className="h-6 w-6 text-gold" /><h3 className="mt-3 text-base">54 Lessons</h3><p className="mt-2 text-sm text-ink-muted">18 weeks across three distinct programs.</p></div>
            <div className="rounded-xl border border-ink-soft bg-ink-soft p-5"><ClipboardCheck className="h-6 w-6 text-gold" /><h3 className="mt-3 text-base">360 Activities</h3><p className="mt-2 text-sm text-ink-muted">Balanced equally across adults, women and kids.</p></div>
            <div className="rounded-xl border border-ink-soft bg-ink-soft p-5"><Smartphone className="h-6 w-6 text-gold" /><h3 className="mt-3 text-base">Digital Learning</h3><p className="mt-2 text-sm text-ink-muted">A responsive desktop and mobile web experience, with native app work tracked separately.</p></div>
          </div>
        </div>
      </section>

      {offer.guaranteeDays && offer.refundPolicyUrl ? <section className="px-5 py-16"><div className="mx-auto max-w-4xl rounded-2xl border border-primary bg-card p-8 text-center"><ShieldCheck className="mx-auto h-9 w-9 text-accent-text" /><h2 className="mt-4 text-2xl">{offer.guaranteeDays}-Day Refund Guarantee</h2><p className="mt-3 text-muted-foreground">Review the official refund terms before purchasing.</p><a className="mt-4 inline-block text-accent-text underline" href={offer.refundPolicyUrl}>Read Refund Policy</a></div></section> : null}

      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-accent-text">Frequently Asked Questions</p><h2 className="mt-3 text-3xl md:text-5xl">Questions Before You Choose?</h2></div>
        <Accordion type="single" collapsible className="mx-auto mt-10 max-w-3xl rounded-xl border bg-card px-6">
          {faqs.map(([q,a],i)=><AccordionItem key={q} value={String(i)}><AccordionTrigger className="text-left">{q}</AccordionTrigger><AccordionContent className="leading-relaxed text-muted-foreground">{a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </section>

      <section className="bg-ink px-5 py-20 text-center text-ink-foreground">
        <p className="eyebrow text-gold">PRACTICAL SELF-DEFENSE</p>
        <h2 className="mx-auto mt-4 max-w-4xl text-3xl md:text-5xl">Build Better Personal Safety Habits, One Practical Lesson at a Time</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-muted">Explore separate programs for adults, women and kids, with practical activities for everyday awareness and preparedness.</p>
        <a href="#pricing" className="btn-cta mt-8">Compare Basic and Premium <ArrowRight className="h-4 w-4" /></a>
      </section>

      <footer className="border-t border-border bg-background px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-display font-bold tracking-wide text-foreground">PRACTICAL SELF-DEFENSE</p><p className="mt-1">Digital personal-safety education.</p></div>
          <div className="flex flex-wrap gap-4"><a href="/terms" className="hover:text-foreground">Terms</a><a href="/privacy" className="hover:text-foreground">Privacy</a>{offer.refundPolicyUrl && <a href={offer.refundPolicyUrl} className="hover:text-foreground">Refund Policy</a>}</div>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-xs leading-relaxed text-muted-foreground">Educational information only. This product does not guarantee protection, replace emergency services or replace qualified instruction. Children's content is designed for parent or guardian participation. Any physical self-defense demonstration requires qualified review before publication.</p>
      </footer>
    </div>
  );
}
