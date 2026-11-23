import { createFileRoute } from "@tanstack/react-router";
import { Check, Dumbbell, Footprints, Hand, HeartPulse, Shield, Target, Trophy, Zap, ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import hero from "@/assets/optimized/hero-kickboxing-mockup.webp";

const cats = [
  ["Punches", Hand], ["Kicks", Zap], ["Footwork", Footprints], ["Defense", Shield],
  ["Pad Work", Target], ["Bag Work", Dumbbell], ["Games", Trophy], ["Conditioning", HeartPulse],
] as const;
import b1 from "@/assets/optimized/mt-bonus-1.webp";
import b2 from "@/assets/kickboxing-bonus-drill-videos.webp";
import b3 from "@/assets/optimized/mt-bonus-3.webp";
import p1 from "@/assets/optimized/mt-preview-1.webp";
import p2 from "@/assets/optimized/mt-preview-2.webp";
import p3 from "@/assets/optimized/mt-preview-3.webp";
import r1 from "@/assets/optimized/mt-proof-1.webp";
import r2 from "@/assets/optimized/mt-proof-2.webp";
import r3 from "@/assets/optimized/mt-proof-3.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: hero, fetchPriority: "high" }],
    meta: [
      { title: "150+ Kids Kickboxing Games, Pad Drills & Class Activities" },
      { name: "description", content: "Ready-to-use Kids Kickboxing games, pad drills and class activities for coaches. Instant access, 7-day guarantee." },
      { property: "og:title", content: "150+ Kids Kickboxing Games, Pad Drills & Class Activities" },
      { property: "og:description", content: "Ready-to-use Kids Kickboxing activities for coaches and gyms. Instant access after purchase." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const OFFER = "Special Offer • Instant Access After Purchase";

const inside = [
  ["150+ Games, Drills & Class Activities", "A ready-to-use library of Kids Kickboxing activities built to help coaches bring more variety, energy and structure to youth classes."],
  ["Warm-Ups & Skipping", "Rope skipping, shadowboxing and movement games that get young fighters focused, loose and ready to train."],
  ["Striking Fundamentals", "Progressions for punches, jabs, crosses, hooks, front kicks and roundhouse kicks — taught with control and age-appropriate technique."],
  ["Pad Work & Partner Drills", "Fun pad rounds, relays and partner challenges that build timing, accuracy and confidence."],
  ["Footwork, Defense & Combinations", "Games for stance, balance, blocking, checking kicks and safe, controlled punch-kick combinations."],
  ["Organized by Level & Goal", "Quickly find activities by level (Beginner, Intermediate, Advanced) and focus: striking, defense, conditioning and more."],
];
const who = [
  ["Kids Kickboxing Coaches", "For coaches who want more variety, organization and engagement in their youth classes."],
  ["Gym Owners", "For gym owners who want a consistent kids curriculum their whole coaching team can use."],
  ["Assistant Coaches", "For assistants who need ready-to-use class ideas without spending hours planning each session."],
  ["Youth Combat Sports Programs", "For programs looking for structured, beginner-friendly Kickboxing activities for younger students."],
];
const bonuses = [
  [b1, "Practice Plans — Ready-to-Use Kickboxing Class Plans", "Structured templates for 45, 60 and 90-minute kids sessions: warm-up, footwork, striking, pad work, conditioning and cool-down."],
  [b2, "Watch & Apply — Kickboxing Drill Videos", "Short technique drill videos you can watch and apply on the mats right away: front kicks, roundhouse kicks, punch-kick combos and pad work — with a clear setup and coaching cues for each one."],
  [b3, "Bonus Resources — Extra Tools for Better Sessions", "Printable technique cards (jab, cross, hook, front kick, roundhouse), weekly training planners and coaching checklists."],
];
const basic = ["150+ Kids Kickboxing Games, Drills & Class Activities", "Warm-Ups & Skipping Routines", "Organized by Category", "Beginner-Friendly Striking Drills", "Printable Digital Material", "Lifetime Access", "7-Day Money-Back Guarantee"];
const premium = ["300+ Kids Kickboxing Games, Drills & Class Activities", "Complete Digital Activity Library", "Organized Member Area", "Warm-Ups & Skipping Routines", "Footwork, Defense & Combinations Activities", "Pad Work Games & Partner Challenges", "Organized by Level and Class Goal", "Bonus: Ready-to-Use Kickboxing Practice Plans", "Bonus: Watch & Apply Kickboxing Drill Videos", "Bonus: Technique Cards & Training Planners", "Printable Coaching Resources", "Lifetime Access", "7-Day Money-Back Guarantee"];
const previews = [
  [p1, "Kickboxing Drill Cards", "See how each activity is organized with a clear goal, setup steps, coaching notes, level and category."],
  [p2, "Complete Kids Class Plan", "Preview a 60-minute session: warm-up and skipping, footwork, striking combinations, pad work, conditioning and cool-down."],
  [p3, "Kickboxing Activity Library", "Browse punching, kicking, combinations, defense, footwork, heavy bag and conditioning in one place."],
];
const proofs = [[r1, "Kids Kickboxing Coach"], [r2, "Gym Owner"], [r3, "Assistant Coach"]];
const faqs = [
  ["How Will I Access the Material?", "You will receive digital access after payment confirmation. The material can be accessed from your phone, tablet or computer."],
  ["Is This a Physical Product?", "No. This is a digital coaching and class-planning resource."],
  ["Is This a Monthly Subscription?", "No. The listed price is a one-time payment."],
  ["Can I Reuse the Activities in My Classes?", "Yes. Coaches can return to the library whenever they need ideas for future classes, subject to the applicable product license."],
  ["Is the Material Suitable for Beginners?", "Yes. Many activities are designed for kids who are new to Kickboxing, with progressions for intermediate and more advanced students."],
  ["Can I Adapt the Activities for Different Age Groups?", "Yes. Qualified coaches can adjust intensity, contact level and complexity according to student age, experience and class goals."],
  ["Is There Sparring or Hard Contact?", "No hard sparring is required. Activities focus on technique, pad work, partner drills and controlled games under coach supervision."],
  ["Can I Print the Activities?", "Yes. Drill cards, technique cards and planners are designed to be printable for convenient class planning."],
  ["Do I Need Special Equipment?", "Most activities use standard gym gear like gloves, focus mitts, kick pads, kick shields, heavy bags and skipping ropes. Requirements are listed with each activity."],
  ["Does This Replace a Kickboxing Coach?", "No. This resource supports qualified coaches and does not replace professional Kickboxing instruction or appropriate supervision."],
  ["Do I Have a Guarantee?", "Yes. The offer includes the stated seven-day guarantee according to the applicable checkout and refund terms."],
];

function Head({ eyebrow, title, sub, light }: { eyebrow?: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className={`eyebrow ${light ? "text-gold" : "text-primary"}`}>{eyebrow}</p>}
      <h2 className="mt-4 text-3xl leading-tight md:text-5xl">{title}</h2>
      {sub && <p className={`mt-5 text-lg font-light leading-relaxed ${light ? "text-ink-foreground/80" : "text-muted-foreground"}`}>{sub}</p>}
    </div>
  );
}

function Index() {
  return (
    <div className="bg-background text-foreground">
      <div className="bg-ink px-4 py-3 text-center leading-relaxed text-ink-foreground eyebrow">{OFFER}</div>

      <section className="mx-auto max-w-5xl px-5 py-16 text-center md:py-20">
        <h1 className="leading-[0.95]">
          <span className="block text-7xl text-primary md:text-8xl">150+</span>
          <span className="mt-4 block text-4xl md:text-6xl">Interactive Kids Kickboxing</span>
          <span className="block text-4xl md:text-6xl">Games, Pad Drills &amp; Class Activities</span>
        </h1>
        <div className="mt-10 rounded-sm bg-ink px-4 py-6 text-ink-foreground">
          <p className="flex items-center justify-center gap-3 font-display text-sm uppercase tracking-wide text-gold md:text-lg">
            <span className="hidden h-px w-14 bg-gold sm:block" />One Complete Kids Kickboxing Library.<span className="hidden h-px w-14 bg-gold sm:block" />
          </p>
          <div className="mt-5 grid grid-cols-4 gap-y-5 md:grid-cols-8">
            {cats.map(([label, Icon], i) => (
              <div key={label} className={`flex flex-col items-center gap-2 ${i % 8 ? "md:border-l md:border-ink-soft" : ""}`}>
                <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground"><Icon className="size-5" /></span>
                <span className="text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-8 font-display text-xl uppercase text-body md:text-2xl">Ready to Use in Class</p>
        <p className="mx-auto mt-6 max-w-3xl text-lg font-light leading-relaxed text-muted-foreground">
          Get instant access to organized games, drills and class activities designed to help Kids Kickboxing coaches bring more variety to class, keep young athletes engaged and spend less time planning each session.
        </p>
        <img src={hero} alt="Kids Kickboxing activity library shown on a laptop, tablet, phone and printed workbooks" width={1152} height={928} fetchPriority="high" decoding="async" className="mx-auto mt-10 w-full max-w-3xl" />
        <a href="#pricing" className="btn-cta mt-8 text-lg">Get My Kickboxing Drills Now</a>
        <p className="mt-5 text-sm text-muted-foreground">Basic includes 150+ activities · Premium includes the complete 300+ collection and all bonuses</p>
        <p className="mt-3 eyebrow text-muted-foreground">{OFFER}</p>
      </section>

      <section className="border-y bg-cream px-5 py-20">
        <Head eyebrow="What's Inside" title="What Will You Receive?" sub="Everything you need to bring more structure, variety and engagement to your Kids Kickboxing classes." />
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {inside.map(([t, d]) => (
            <div key={t} className="rounded-xl border-l-4 border-primary bg-card p-7 shadow-sm">
              <h3 className="text-lg">{t}</h3>
              <p className="mt-3 font-light leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-20">
        <Head eyebrow="Who Is This For?" title="Built for Kickboxing Coaches Who Want Better Kids Classes" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {who.map(([t, d]) => (
            <div key={t} className="rounded-xl bg-cream p-7">
              <h3 className="text-lg text-primary">{t}</h3>
              <p className="mt-3 font-light leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted-foreground">
          This material is an independent coaching and class-planning resource. It does not replace qualified Kickboxing instruction, gym safety rules or appropriate supervision.
        </p>
      </section>

      <section className="bg-ink px-5 py-20 text-ink-foreground">
        <Head light eyebrow="Exclusive Bonuses" title="Get 3 Premium Bonuses Free" />
        <p className="mt-3 text-center eyebrow text-gold">Included with the Premium Plan</p>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {bonuses.map(([img, t, d]) => (
            <div key={t} className="overflow-hidden rounded-xl border border-gold/35 bg-ink-soft">
              <img src={img} alt={t} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
              <div className="p-6">
                <h3 className="text-lg">{t}</h3>
                <p className="mt-3 font-light leading-relaxed text-ink-foreground/80">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="px-5 py-20">
        <Head eyebrow="Choose Your Kickboxing Library" title="Choose the Kickboxing Library That Fits Your Classes" />
        <div className="mx-auto mt-12 grid max-w-6xl items-start gap-8 md:grid-cols-2">
          <div className="rounded-2xl border-2 bg-card p-8">
            <p className="eyebrow text-muted-foreground">Starter</p>
            <h3 className="mt-2 text-3xl">Basic Plan</h3>
            <p className="mt-3 font-light text-muted-foreground">A ready-to-use collection for coaches who want more variety in their Kids Kickboxing classes.</p>
            <p className="mt-5 rounded-lg bg-cream px-4 py-3 font-display text-sm uppercase">150+ Games, Drills &amp; Activities</p>
            <p className="mt-6 font-display text-5xl">$9.99</p>
            <p className="mt-2 text-sm text-muted-foreground">One-time payment · Lifetime access</p>
            <ul className="mt-6 space-y-3">
              {basic.map((f) => <li key={f} className="flex gap-3 font-light"><Check className="mt-0.5 size-5 shrink-0 text-primary" />{f}</li>)}
            </ul>
            <a href="https://pay.hotmart.com/Q108064137U?off=4ilv8pvr&checkoutMode=10" className="mt-8 flex w-full items-center justify-center rounded-lg border-2 border-foreground py-4 font-display uppercase transition-colors hover:bg-foreground hover:text-background">Choose Basic</a>
          </div>
          <div className="relative rounded-2xl border-2 border-gold bg-ink p-8 text-ink-foreground shadow-2xl">
            <p className="absolute -top-4 left-1/2 w-max max-w-[calc(100%-1rem)] -translate-x-1/2 rounded-full bg-primary px-4 py-2 text-center leading-relaxed eyebrow text-primary-foreground">Best Value — Most Popular</p>
            <p className="eyebrow text-gold">Complete</p>
            <h3 className="mt-2 text-3xl">Premium Plan</h3>
            <p className="mt-3 font-light text-ink-foreground/80">Everything in Basic plus the complete 300+ activity collection and all Premium bonuses.</p>
            <p className="mt-5 rounded-lg bg-gold px-4 py-3 font-display text-sm uppercase text-ink">Complete 300+ Collection + All Bonuses</p>
            <img src={hero} alt="Premium Kickboxing activity library" loading="lazy" decoding="async" className="mt-6 w-full rounded-lg bg-background" />
            <p className="mt-6 font-display text-ink-foreground/60 line-through">Was $67</p>
            <p className="font-display text-5xl">$19.99</p>
            <p className="mt-2 text-sm text-ink-foreground/70">One-time payment · Lifetime access</p>
            <ul className="mt-6 space-y-3">
              {premium.map((f) => <li key={f} className="flex gap-3 font-light"><Check className="mt-0.5 size-5 shrink-0 text-gold" />{f}</li>)}
            </ul>
            <a href="https://pay.hotmart.com/I108064159Q?off=wljvxlh2&checkoutMode=10" className="btn-cta mt-8 w-full">Get Complete Access</a>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <Head eyebrow="See Inside" title="Explore the Material Before You Buy" sub="See examples of the activities, class plans and organized digital content included with your purchase." />
        <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:grid-cols-3">
          {previews.map(([img, t, d]) => (
            <div key={t} className="overflow-hidden rounded-xl border bg-cream">
              <img src={img} alt={t} width={640} height={800} loading="lazy" decoding="async" className="w-full" />
              <div className="p-6">
                <h3 className="text-lg">{t}</h3>
                <p className="mt-3 font-light leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream px-5 py-20">
        <Head eyebrow="What Coaches Are Saying" title="What Kickboxing Coaches Are Saying About the Material" />
        <p className="mt-4 text-center text-sm text-muted-foreground md:hidden">Swipe to see more</p>
        <div className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {proofs.map(([img, c]) => (
            <figure key={c} className="w-[80%] shrink-0 snap-center md:w-auto">
              <img src={img} alt={`Testimonial from a ${c}`} loading="lazy" decoding="async" className="w-full rounded-xl shadow-md" />
              <figcaption className="mt-3 text-center eyebrow text-muted-foreground">{c}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-center text-ink-foreground">
        <h2 className="mx-auto max-w-3xl text-3xl leading-tight md:text-5xl">Bring More Energy to Your Next Kickboxing Class</h2>
        <p className="mt-5 text-lg font-light text-ink-foreground/80">Get instant access to 150+ Kids Kickboxing games, pad drills and ready-to-use class activities.</p>
        <a href="#pricing" className="btn-cta mt-8">Get My Kickboxing Drills Now</a>
        <p className="mt-6 eyebrow text-ink-foreground/70">{OFFER}</p>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center">
        <div className="mx-auto flex size-28 flex-col items-center justify-center rounded-full bg-primary text-primary-foreground">
          <ShieldCheck className="size-5" />
          <span className="mt-1 font-display">7 DAYS</span>
        </div>
        <h2 className="mt-8 text-3xl md:text-4xl">Try the Material Risk-Free</h2>
        <p className="mt-5 text-lg font-light leading-relaxed text-muted-foreground">Explore the material and see how it fits your Kids Kickboxing class-planning needs. If it is not right for you, request a refund within seven days according to the applicable refund policy.</p>
        <p className="mt-6 eyebrow text-primary">7-Day Money-Back Guarantee</p>
      </section>

      <section className="mx-auto max-w-3xl border-t px-5 py-20">
        <h2 className="text-center text-3xl md:text-5xl">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="mt-10">
          {faqs.map(([q, a]) => (
            <AccordionItem key={q} value={q ?? ""}>
              <AccordionTrigger className="text-left text-base font-semibold">{q}</AccordionTrigger>
              <AccordionContent className="font-light leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-ink px-5 py-20 text-center text-ink-foreground">
        <h2 className="text-3xl leading-tight md:text-5xl">Transform Your Next <span className="block text-primary">Kids Kickboxing Class</span></h2>
        <p className="mt-5 text-lg font-light text-ink-foreground/80">More variety. Better organization. Less time planning.</p>
        <a href="#pricing" className="btn-cta mt-8">Get Instant Access Now</a>
        <p className="mt-6 eyebrow text-ink-foreground/70">{OFFER}</p>
      </section>

      <footer className="border-t px-5 py-10 text-center text-sm text-muted-foreground">
        <nav className="flex flex-wrap justify-center gap-6">
          <a href="#terms" className="hover:text-foreground">Terms of Use</a>
          <a href="#privacy" className="hover:text-foreground">Privacy Policy</a>
          <a href="#refund" className="hover:text-foreground">Refund Policy</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
        <p className="mt-4">© 2026 Kids Kickboxing Activities. All rights reserved.</p>
      </footer>
    </div>
  );
}
