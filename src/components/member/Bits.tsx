import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { checkoutReady, offer } from "@/lib/offer";

export function ProgressBar({ percent, label }: { percent: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2 w-full overflow-hidden rounded-full bg-secondary">
      <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${percent}%` }} />
    </div>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header>
      {eyebrow && <p className="eyebrow text-accent-text">{eyebrow}</p>}
      <h1 className="mt-1 text-2xl leading-tight sm:text-3xl">{title}</h1>
      {children && <div className="mt-2 max-w-3xl text-muted-foreground">{children}</div>}
    </header>
  );
}

/** Shown to Basic members wherever Premium material is listed. */
export function PremiumNotice({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-ink p-6 text-ink-foreground sm:flex-row sm:items-center sm:justify-between">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink-soft text-gold"><Lock className="h-5 w-5" /></span>
        <div><p className="font-display font-bold">{title}</p><p className="mt-1 text-sm text-ink-muted">{text}</p></div>
      </div>
      {checkoutReady(offer.premium) ? (
        <a href={offer.premium.checkoutUrl ?? undefined} target="_blank" rel="noreferrer" className="btn-cta shrink-0 !px-5 !py-2.5 text-sm">Upgrade to Premium</a>
      ) : (
        <span className="shrink-0 rounded-lg border border-ink-soft px-4 py-2 text-sm text-ink-muted">Included in the Premium plan</span>
      )}
    </div>
  );
}
