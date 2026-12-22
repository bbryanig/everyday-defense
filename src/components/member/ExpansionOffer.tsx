import { useEffect, useState } from "react";
import { CalendarPlus, Shield, X } from "lucide-react";
import { useAccess } from "@/lib/access-context";

export const MONTHLY_EXPANSION_URL = "https://pay.hotmart.com/L109114799E";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function refusalKey(email: string) {
  return `ed-monthly-expansion-refused-at:${email.trim().toLowerCase()}`;
}

export function ExpansionOfferProvider({ children }: { children: React.ReactNode }) {
  const access = useAccess();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!access.email || access.monthly) {
      setOpen(false);
      return;
    }
    try {
      const refusedAt = Number(window.localStorage.getItem(refusalKey(access.email)));
      if (refusedAt && Date.now() - refusedAt < SEVEN_DAYS_MS) return;
    } catch {
      // If storage is unavailable, still show the offer once for this session.
    }
    const timer = window.setTimeout(() => setOpen(true), 800);
    return () => window.clearTimeout(timer);
  }, [access.email, access.monthly]);

  function refuse() {
    try {
      window.localStorage.setItem(refusalKey(access.email), String(Date.now()));
    } catch {
      // Closing still hides the popup for this session.
    }
    setOpen(false);
  }

  return (
    <>
      {children}
      {open && !access.monthly ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Monthly Expansion offer">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#101820] text-white shadow-2xl ring-1 ring-white/10">
            <button type="button" onClick={refuse} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-white/20 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="bg-gradient-to-br from-red-700 via-red-600 to-[#101820] px-6 pb-6 pt-7">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-red-700 shadow-lg">
                  <Shield className="h-7 w-7" fill="currentColor" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-red-100">Everyday Defense</p>
                  <p className="text-sm font-bold text-white/80">Instructor Hub</p>
                </div>
              </div>
              <h2 className="mt-5 text-2xl font-black leading-tight">THE ULTIMATE EVERYDAY DEFENSE DRILLS &amp; LESSON PLANS EXPANSION</h2>
            </div>
            <div className="px-6 py-6">
              <p className="text-sm leading-relaxed text-white/75">Fresh drills, scenarios and ready-to-use lesson plans added every month, so your classes never run out of new material.</p>
              <p className="mt-5 text-3xl font-black">US$12.90<span className="text-base font-bold text-white/60">/month</span></p>
              <a href={MONTHLY_EXPANSION_URL} target="_blank" rel="noreferrer" className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 py-3.5 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-500">
                <CalendarPlus className="h-5 w-5" /> Get the Monthly Expansion
              </a>
              <button type="button" onClick={refuse} className="mt-3 w-full rounded-2xl px-5 py-3 text-sm font-bold text-white/60 transition hover:bg-white/5 hover:text-white">No thanks, maybe later</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function ExpansionMenuItem() {
  const access = useAccess();
  if (access.monthly) return null;
  return (
    <a href={MONTHLY_EXPANSION_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50">
      <CalendarPlus className="h-5 w-5" /> Monthly Expansion — US$12.90/month
    </a>
  );
}

export function ExpansionHomeOffer() {
  const access = useAccess();
  if (access.monthly) return null;
  return (
    <a href={MONTHLY_EXPANSION_URL} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-red-700 to-red-600 p-5 text-white shadow-lg transition hover:brightness-110">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-red-700">
        <Shield className="h-7 w-7" fill="currentColor" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-black uppercase tracking-[0.18em] text-red-100">Everyday Defense · Instructor Hub</span>
        <span className="mt-1 block font-black leading-snug">THE ULTIMATE EVERYDAY DEFENSE DRILLS &amp; LESSON PLANS EXPANSION</span>
        <span className="mt-1 block text-sm font-bold text-white/85">US$12.90/month — new drills &amp; lesson plans every month</span>
      </span>
    </a>
  );
}
