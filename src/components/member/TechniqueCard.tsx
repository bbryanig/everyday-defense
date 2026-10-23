import { CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import type { CardResource } from "@/lib/resources";
import { CARD_IMAGES } from "@/lib/card-images";

export function TechniqueCard({ card }: { card: CardResource }) {
  return (
    <article className="break-inside-avoid overflow-hidden rounded-xl border bg-card print:mb-6 print:border-foreground">
      <img src={CARD_IMAGES[card.image]} alt={card.name} width={992} height={672} loading="lazy" className="aspect-[3/2] w-full object-cover" />
      <div className="space-y-4 p-5">
        <div>
          <h2 className="text-xl">{card.name.replace(" — Technique Card", "")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{card.description}</p>
        </div>
        <div>
          <p className="eyebrow text-accent-text">Steps</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">{card.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>
        <div>
          <p className="eyebrow text-accent-text">Coaching cues</p>
          <ul className="mt-2 space-y-1 text-sm">{card.cues.map((c) => <li key={c} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />{c}</li>)}</ul>
        </div>
        <div>
          <p className="eyebrow text-accent-text">Common mistakes</p>
          <ul className="mt-2 space-y-1 text-sm">{card.mistakes.map((m) => <li key={m} className="flex gap-2"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />{m}</li>)}</ul>
        </div>
        <p className="flex gap-2 rounded-lg bg-muted p-3 text-sm"><ShieldCheck className="h-4 w-4 shrink-0 text-accent-text" />{card.safety}</p>
      </div>
    </article>
  );
}
