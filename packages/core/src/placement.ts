import { COURSE_CATALOG, type CourseItem } from "./catalog";

export type PlacementRole = "leader" | "scrum_master" | "product" | "engineer" | "newcomer";
export type PlacementExperience = "beginner" | "intermediate" | "experienced";
export type PlacementGoal = "certify" | "lead_art" | "portfolio" | "explore";

export interface PlacementInput {
  role: PlacementRole;
  experience: PlacementExperience;
  goal: PlacementGoal;
}

export interface PlacementRecommendation {
  course: CourseItem;
  reason: string;
}

function findCourseOrFallback(id: string): CourseItem {
  return COURSE_CATALOG.find((c) => c.id === id) ?? COURSE_CATALOG[0];
}

/**
 * Recommends the best-fit SAFe® course or workshop for a learner's role,
 * Agile experience level, and primary goal.
 */
export function recommendCoursePath(input: PlacementInput): PlacementRecommendation {
  if (input.goal === "explore" || input.role === "newcomer") {
    return {
      course: findCourseOrFallback("free-safe-workshop"),
      reason:
        "Start with our free 90-minute live SAFe® workshop to explore roles and PI Planning before committing to a certification.",
    };
  }

  if (input.goal === "portfolio") {
    return {
      course: findCourseOrFallback("safe-lpm"),
      reason:
        "Lean Portfolio Management (LPM) equips you to align enterprise strategy, Lean budgets, and portfolio flow.",
    };
  }

  if (input.role === "product") {
    const id = input.experience === "experienced" ? "safe-apm" : "safe-popm";
    return {
      course: findCourseOrFallback(id),
      reason:
        id === "safe-apm"
          ? "Agile Product Management (APM) deepens Design Thinking and continuous exploration for experienced product leaders."
          : "SAFe® POPM connects customer-centric product strategy directly to Agile Release Train backlog execution.",
    };
  }

  if (input.role === "scrum_master") {
    if (input.goal === "lead_art") {
      return {
        course: findCourseOrFallback("safe-rte"),
        reason:
          "Release Train Engineer (RTE) prepares you to facilitate and coach an entire Agile Release Train.",
      };
    }
    const id = input.experience === "experienced" ? "safe-advanced-sm" : "safe-scrum-master";
    return {
      course: findCourseOrFallback(id),
      reason:
        id === "safe-advanced-sm"
          ? "Advanced Scrum Master (SASM) builds systems thinking and multi-team coaching skills."
          : "SAFe® Scrum Master (SSM) gives you a strong foundation in team-level Agile execution and iteration flow.",
    };
  }

  if (input.role === "engineer") {
    return {
      course: findCourseOrFallback("safe-devops"),
      reason:
        "SAFe® DevOps (SDP) focuses on optimizing the Continuous Delivery Pipeline from exploration to release.",
    };
  }

  return {
    course: findCourseOrFallback("leading-safe"),
    reason:
      "Leading SAFe® 6.0 (SAFe® Agilist) is our flagship certification for leaders driving Lean-Agile transformations.",
  };
}
