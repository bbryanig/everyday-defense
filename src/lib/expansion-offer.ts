export const EXPANSION_CHECKOUT = "https://pay.hotmart.com/B108207636X?off=hf0f86q7&checkoutMode=10";
export const EXPANSION_PRICE = 12.90;
export const OFFER_WINDOW_MS = 10 * 60 * 1000;
export const OFFER_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;
export type OfferState = { startedAt: number };

export function offerDue(state: OfferState | null, now: number): boolean {
  return !state || now - state.startedAt >= OFFER_INTERVAL_MS;
}

export function secondsRemaining(state: OfferState | null, now: number): number {
  return state ? Math.max(0, Math.ceil((state.startedAt + OFFER_WINDOW_MS - now) / 1000)) : 0;
}

export function readOffer(key: string): OfferState | null {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "null");
    return value && Number.isFinite(value.startedAt) && value.startedAt > 0 ? { startedAt: value.startedAt } : null;
  } catch { return null; }
}

export function writeOffer(key: string, state: OfferState): void {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* Storage may be disabled. */ }
}