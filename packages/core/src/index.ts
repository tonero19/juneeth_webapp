export interface PromoResult {
  code: string;
  discountEur: number;
  finalPriceEur: number;
  applied: boolean;
}

const PROMO_CODES: Record<string, number> = {
  EARLYBIRD150: 150,
};

/**
 * Applies a known promo code to a base course price in EUR.
 * Clamps the final price at 0 EUR.
 */
export function applyPromoCode(basePriceEur: number, rawCode: string): PromoResult {
  const normalized = rawCode.trim().toUpperCase();
  const discountEur = PROMO_CODES[normalized] ?? 0;
  const applied = discountEur > 0;
  const finalPriceEur = Math.max(0, basePriceEur - discountEur);

  return {
    code: normalized,
    discountEur,
    finalPriceEur,
    applied,
  };
}

export const SITE_METADATA = {
  brandName: "Juneeth Consulting",
  domain: "https://juneethconsulting.de",
  announcementText: "Limited Offer: Get €150 OFF Use code: EARLYBIRD150",
  promoCode: "EARLYBIRD150",
} as const;

export * from "./navigation";
export * from "./catalog";
export * from "./landing";
export * from "./placement";
export * from "./course-details";
export * from "./enquiry";
export * from "./corporate";
