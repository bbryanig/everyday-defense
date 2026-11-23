import { createContext, useContext, useEffect, useState } from "react";
import { ArrowRight, Check, Clock3, Gift, Layers, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useAccess } from "@/lib/access-context";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EXPANSION_CHECKOUT, EXPANSION_PRICE, offerDue, readOffer, secondsRemaining, writeOffer, type OfferState } from "@/lib/expansion-offer";
import photo from "@/assets/optimized/app-focus-kick.webp";

export const ExpansionOfferContext = createContext<() => void>(() => {});
export const useExpansionOffer = () => useContext(ExpansionOfferContext);

export function ExpansionOfferProvider({ email, children }: { email: string; children: React.ReactNode }) {
  const { monthlyUpdates } = useAccess();
  const key = `kmt_expansion_offer_v1:${email.toLowerCase()}`;
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<OfferState | null>(null);
  const [now, setNow] = useState(Date.now);

  function showOffer() {
    if (monthlyUpdates) return;
    const time = Date.now();
    const saved = readOffer(key);
    const next = offerDue(saved, time) ? { startedAt: time } : saved;
    if (next) writeOffer(key, next);
    setState(next);
    setNow(time);
    setOpen(true);
  }

  useEffect(() => {
    if (monthlyUpdates) {
      setOpen(false);
      return;
    }
    const check = () => {
      const time = Date.now();
      const saved = readOffer(key);
      if (!offerDue(saved, time)) return;
      const next = { startedAt: time };
      writeOffer(key, next);
      setState(next);
      setNow(time);
      setOpen(true);
    };
    const delay = window.setTimeout(check, 1800);
    window.addEventListener("focus", check);
    const weeklyCheck = window.setInterval(check, 60_000);
    return () => {
      window.clearTimeout(delay);
      window.clearInterval(weeklyCheck);
      window.removeEventListener("focus", check);
    };
  }, [key, monthlyUpdates]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [open]);

  const remaining = secondsRemaining(state, now);
  const time = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;

  return (
    <ExpansionOfferContext.Provider value={showOffer}>
      {children}
      <Dialog open={open && !monthlyUpdates} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-xl gap-0 overflow-y-auto overscroll-contain rounded-lg border-border bg-card p-0 text-card-foreground [&>button]:z-20 [&>button]:bg-card [&>button]:p-1 [&>button]:text-card-foreground max-sm:bottom-0 max-sm:left-0 max-sm:top-auto max-sm:w-full max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:rounded-t-2xl max-sm:data-[state=open]:slide-in-from-bottom max-sm:data-[state=closed]:slide-out-to-bottom max-sm:data-[state=open]:zoom-in-100 max-sm:data-[state=closed]:zoom-out-100">
          <div className="relative overflow-hidden bg-ink px-5 pb-5 pt-6 text-ink-foreground sm:px-6 sm:pb-6 sm:pt-7">
            <div className="relative z-10 max-w-[72%] sm:max-w-[75%]">
              <p className="flex items-center gap-2 text-xs font-bold text-gold"><Sparkles className="h-4 w-4 shrink-0" /> EXCLUSIVE MEMBER OFFER</p>
              <DialogTitle className="mt-3 text-xl leading-tight tracking-normal sm:mt-4 sm:text-2xl">The Ultimate Drills &amp; Lesson Plans Expansion</DialogTitle>
              <p className="mt-2 text-sm font-semibold opacity-95 sm:mt-3">Fresh updates delivered to your app every single month.</p>
            </div>
            <img src={photo} alt="Kids Kickboxing controlled pad drill" width={320} height={320} decoding="async" className="absolute bottom-0 right-0 h-36 w-[30%] object-contain object-bottom opacity-65 sm:h-48 sm:w-[32%]" />
          </div>
          <div className="space-y-4 p-4 sm:space-y-5 sm:p-6">
            <DialogDescription className="text-sm sm:text-base">Everything you need to run better kids kickboxing classes — watch real video drills, apply them on the mat and plan your lessons in minutes. Your membership keeps growing: new material lands in your app every month.</DialogDescription>
            <ul className="space-y-2.5 text-sm sm:space-y-3">
              {[
                "150+ video drills & activities — watch each drill in action, then apply it on the mat",
                "Pad work, combos, movement, games & lesson plans — all in one place",
                "New drills, lesson material & bonuses delivered every month at no extra cost",
                "Step-by-step coaching notes & built-in round timers — just open and run the class",
              ].map((item) => <li key={item} className="flex items-start gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" /><span className="min-w-0">{item}</span></li>)}
            </ul>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-y border-border py-3.5 sm:py-4">
              <div className="min-w-0"><p className="text-xs font-semibold text-muted-foreground">{remaining > 0 ? "Member offer" : "Offer window ended"}</p><p className="mt-1 text-2xl font-bold sm:text-3xl">{remaining > 0 ? `$${EXPANSION_PRICE.toFixed(2)}` : "Explore the plan"}{remaining > 0 && <span className="ml-2 text-xs font-normal text-muted-foreground">USD</span>}</p></div>
              <div role="timer" aria-label="Offer time remaining" className="flex shrink-0 items-center gap-2 rounded-md bg-muted px-3 py-2 text-foreground"><Clock3 className="h-4 w-4 shrink-0" /><span className="text-lg font-bold tabular-nums sm:text-xl">{time}</span></div>
            </div>
            <Button asChild className="h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-base font-bold"><a href={EXPANSION_CHECKOUT} target="_blank" rel="noopener noreferrer">{remaining > 0 ? "Get the Expansion — $12.90" : "View Plan at Hotmart"}<ArrowRight /></a></Button>
            <p className="text-center text-xs text-muted-foreground">Secure checkout via Hotmart. Payment terms are shown at checkout.</p>
            <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => setOpen(false)}>Not now</Button>
          </div>
        </DialogContent>
      </Dialog>
    </ExpansionOfferContext.Provider>
  );
}

export function ExpansionHomeOffer() {
  const show = useExpansionOffer();
  const { monthlyUpdates } = useAccess();
  if (monthlyUpdates) return <section className="flex flex-col gap-4 border-y border-border bg-card px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex min-w-0 items-start gap-3"><Check className="mt-1 h-6 w-6 shrink-0 text-accent-text" /><div className="min-w-0"><h2 className="text-base leading-tight">Monthly Updates Active ✅</h2><p className="mt-1 text-sm text-muted-foreground">Your expansion subscription is active. New drills, lesson material &amp; bonuses every month.</p></div></div>
    <Button asChild className="h-11 shrink-0 font-bold"><Link to="/app/videos">Browse Drill Videos <ArrowRight /></Link></Button>
  </section>;
  return <section className="flex flex-col gap-4 border-y border-border bg-card px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex min-w-0 items-start gap-3"><Layers className="mt-1 h-6 w-6 shrink-0 text-accent-text" /><div className="min-w-0"><p className="flex items-center gap-1.5 text-xs font-bold text-accent-text"><Gift className="h-3.5 w-3.5 shrink-0" /> EXCLUSIVE MEMBER OFFER</p><h2 className="mt-1 text-base leading-tight">The Ultimate Drills &amp; Lesson Plans Expansion</h2><p className="mt-1 text-sm text-muted-foreground">150+ video drills & activities · New updates every month</p></div></div>
    <div className="flex shrink-0 flex-col gap-1"><Button onClick={show} className="h-11 font-bold">Explore & Subscribe <ArrowRight /></Button><Button onClick={show} variant="ghost" size="sm" className="text-muted-foreground">View offer</Button></div>
  </section>;
}