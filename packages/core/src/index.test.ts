import { describe, expect, it } from "vitest";
import { applyPromoCode, SITE_METADATA } from "./index";

describe("applyPromoCode", () => {
  it("applies EARLYBIRD150 case-insensitively", () => {
    const result = applyPromoCode(1200, " earlybird150 ");
    expect(result).toEqual({
      code: "EARLYBIRD150",
      discountEur: 150,
      finalPriceEur: 1050,
      applied: true,
    });
  });

  it("clamps discounted price at 0 EUR", () => {
    const result = applyPromoCode(100, "EARLYBIRD150");
    expect(result.finalPriceEur).toBe(0);
    expect(result.applied).toBe(true);
  });

  it("ignores unknown promo codes", () => {
    const result = applyPromoCode(1200, "INVALID");
    expect(result).toEqual({
      code: "INVALID",
      discountEur: 0,
      finalPriceEur: 1200,
      applied: false,
    });
  });
});

describe("SITE_METADATA", () => {
  it("exposes brand name", () => {
    expect(SITE_METADATA.brandName).toBe("Juneeth Consulting");
  });
});
