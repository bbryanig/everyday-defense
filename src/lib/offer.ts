/**
 * Commercial configuration for EVERYDAY DEFENSE.
 * Checkout URLs carry ?checkoutMode=10: that is the Hotmart checkout mode
 * that shows the order bumps (Student Progress, Motivation & Rewards and
 * Take all). Without it the order-bump cards do not appear.
 */
export type PlanOffer = { price: string | null; checkoutUrl: string | null };

export const offer: {
  basic: PlanOffer;
  premium: PlanOffer;
  guaranteeDays: number | null;
  refundPolicyUrl: string | null;
  supportEmail: string | null;
} = {
  basic: { price: "$9.90", checkoutUrl: "https://pay.hotmart.com/C109113878B?checkoutMode=10" },
  premium: { price: "$19.90", checkoutUrl: "https://pay.hotmart.com/W109113973K?checkoutMode=10" },
  guaranteeDays: null,
  refundPolicyUrl: null,
  supportEmail: null,
};

export const checkoutReady = (p: PlanOffer) => !!p.price && !!p.checkoutUrl && /^https:\/\//.test(p.checkoutUrl);
