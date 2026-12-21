export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-ink-soft" />
      <path d="M32 10l18 6v14c0 12-7.6 20.6-18 24-10.4-3.4-18-12-18-24V16z" className="fill-primary" />
      <path d="M23 32l6.5 6.5L42 26" fill="none" className="stroke-ink" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex min-w-0 items-center gap-2.5 ${className}`}>
      <BrandMark className="h-9 w-9 shrink-0" />
      <span className="min-w-0 font-display text-[0.8rem] font-bold leading-tight tracking-[0.08em]">
        PRACTICAL<span className="block text-primary">SELF-DEFENSE</span>
      </span>
    </span>
  );
}
