import { describe, expect, it } from "vitest";
import {
  applyPromoCode,
  calculateCartTotals,
  COURSE_CATALOG,
  filterCourses,
  getAllCourseSlugs,
  getCourseDetailBySlug,
  NAV_LINKS,
  recommendCoursePath,
  ROADMAP_STEPS,
  SITE_METADATA,
} from "./index";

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

describe("R-01 shared domain models", () => {
  it("exposes 11 courses and resources in COURSE_CATALOG", () => {
    expect(COURSE_CATALOG).toHaveLength(11);
  });

  it("filters courses by query", () => {
    const matches = filterCourses("Scrum Master");
    expect(matches.length).toBeGreaterThanOrEqual(2);
  });

  it("calculates cart totals with EARLYBIRD150", () => {
    const totals = calculateCartTotals(
      [{ courseId: "leading-safe", quantity: 1 }],
      "EARLYBIRD150"
    );
    expect(totals.itemCount).toBe(1);
    expect(totals.subtotalEur).toBe(1200);
    expect(totals.promo.applied).toBe(true);
    expect(totals.totalEur).toBe(1050);
  });

  it("exposes 9 desktop nav links and 6 roadmap steps", () => {
    expect(NAV_LINKS).toHaveLength(9);
    expect(ROADMAP_STEPS).toHaveLength(6);
    expect(SITE_METADATA.brandName).toBe("Juneeth Consulting");
  });
});

describe("R-02 recommendCoursePath", () => {
  it("recommends free workshop for newcomers or explorers", () => {
    const rec = recommendCoursePath({
      role: "newcomer",
      experience: "beginner",
      goal: "certify",
    });
    expect(rec.course.id).toBe("free-safe-workshop");
  });

  it("recommends LPM for portfolio goal", () => {
    const rec = recommendCoursePath({
      role: "leader",
      experience: "experienced",
      goal: "portfolio",
    });
    expect(rec.course.id).toBe("safe-lpm");
  });

  it("recommends RTE for scrum masters aiming to lead an ART", () => {
    const rec = recommendCoursePath({
      role: "scrum_master",
      experience: "experienced",
      goal: "lead_art",
    });
    expect(rec.course.id).toBe("safe-rte");
  });

  it("recommends Leading SAFe for leaders certifying", () => {
    const rec = recommendCoursePath({
      role: "leader",
      experience: "intermediate",
      goal: "certify",
    });
    expect(rec.course.id).toBe("leading-safe");
  });
});

describe("R-03 course details", () => {
  it("resolves all 11 course slugs", () => {
    const slugs = getAllCourseSlugs();
    expect(slugs).toHaveLength(11);
    for (const slug of slugs) {
      const detail = getCourseDetailBySlug(slug);
      expect(detail).toBeDefined();
      expect(detail?.outcomes.length).toBeGreaterThan(0);
    }
  });

  it("returns undefined for unknown slug", () => {
    expect(getCourseDetailBySlug("non-existent-slug")).toBeUndefined();
  });
});
