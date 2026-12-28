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
  validateEnquiry,
  CORPORATE_DISCOVERY_CTA_HREF,
  CORPORATE_ROLLOUT_PHASES,
  ENQUIRY_TYPES,
  getTeamTrainingOptions,
  type EnquiryInput,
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

describe("R-05 validateEnquiry", () => {
  const validEnquiry: EnquiryInput = {
    name: "Ada Example",
    email: "ada@example.com",
    organisation: "Example GmbH",
    type: "course",
    courseSlug: "Jj6du",
    message: "I would like to know more about the next POPM cohort.",
  };

  it("accepts a complete valid enquiry", () => {
    expect(validateEnquiry(validEnquiry)).toEqual([]);
  });

  it("accepts an enquiry without optional fields", () => {
    expect(
      validateEnquiry({
        name: "Ada Example",
        email: "ada@example.com",
        type: "other",
        message: "Hello, I have a question about your trainings.",
      })
    ).toEqual([]);
  });

  it("reports missing name, email, and message", () => {
    const errors = validateEnquiry({
      name: "",
      email: "",
      type: "course",
      message: "",
    });
    expect(errors.map((error) => error.field)).toEqual(["name", "email", "message"]);
  });

  it("rejects a malformed email address", () => {
    const errors = validateEnquiry({ ...validEnquiry, email: "not-an-email" });
    expect(errors.map((error) => error.field)).toEqual(["email"]);
  });

  it("rejects an over-length message", () => {
    const errors = validateEnquiry({
      ...validEnquiry,
      message: "x".repeat(2001),
    });
    expect(errors.map((error) => error.field)).toEqual(["message"]);
  });

  it("rejects an unknown course slug", () => {
    const errors = validateEnquiry({
      ...validEnquiry,
      courseSlug: "non-existent-slug",
    });
    expect(errors.map((error) => error.field)).toEqual(["courseSlug"]);
  });

  it("accepts every catalog slug", () => {
    for (const slug of getAllCourseSlugs()) {
      expect(validateEnquiry({ ...validEnquiry, courseSlug: slug })).toEqual([]);
    }
  });
});

describe("R-04 corporate rollout and team training", () => {
  it("exposes rollout phases in stable assess-to-sustain order", () => {
    expect(CORPORATE_ROLLOUT_PHASES.length).toBeGreaterThan(0);
    expect(CORPORATE_ROLLOUT_PHASES.map((phase) => phase.id)).toEqual([
      "assess",
      "pilot",
      "scale",
      "sustain",
    ]);
    const ids = CORPORATE_ROLLOUT_PHASES.map((phase) => phase.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const phase of CORPORATE_ROLLOUT_PHASES) {
      expect(phase.title).not.toBe("");
      expect(phase.summary).not.toBe("");
      expect(phase.outcomes.length).toBeGreaterThan(0);
    }
  });

  it("links every team training option into the existing catalog", () => {
    const options = getTeamTrainingOptions();
    expect(options.length).toBeGreaterThan(0);
    const ids = options.map((option) => option.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const option of options) {
      if (option.catalogHref === "/courses") continue;
      expect(option.catalogHref.startsWith("/b/")).toBe(true);
      const slug = option.catalogHref.slice("/b/".length);
      expect(getCourseDetailBySlug(slug)).toBeDefined();
    }
  });

  it("points the discovery CTA at the R-05 form with a valid enquiry type", () => {
    const url = new URL(CORPORATE_DISCOVERY_CTA_HREF, "https://example.com");
    expect(url.pathname).toBe("/contact");
    const type = url.searchParams.get("type");
    expect(ENQUIRY_TYPES.some((enquiryType) => enquiryType.value === type)).toBe(
      true
    );
  });
});
