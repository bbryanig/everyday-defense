/**
 * Commercial configuration for PRACTICAL SELF-DEFENSE.
 * Every value stays null until the owner supplies it: the sales page shows the
 * purchase action as pending instead of inventing a price, a refund promise or
 * sending buyers to another product's checkout.
 */
export type PlanOffer = { price: string | null; checkoutUrl: string | null };

export const offer: {
  basic: PlanOffer;
  premium: PlanOffer;
  guaranteeDays: number | null;
  refundPolicyUrl: string | null;
  supportEmail: string | null;
} = {
  basic: { price: "$9.90", checkoutUrl: "https://pay.hotmart.com/C109113878B" },
  premium: { price: "$19.90", checkoutUrl: "https://pay.hotmart.com/W109113973K" },
  guaranteeDays: null,
  refundPolicyUrl: null,
  supportEmail: null,
};

export const checkoutReady = (p: PlanOffer) => !!p.price && !!p.checkoutUrl && /^https:\/\//.test(p.checkoutUrl);
