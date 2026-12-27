import { applyPromoCode, type PromoResult } from "./index";

export type CourseCategory = "Certification" | "Workshop" | "Playbook";

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  category: CourseCategory;
  priceEur: number;
  duration: string;
  format: string;
  summary: string;
  badge?: string;
}

export interface CartItem {
  courseId: string;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotalEur: number;
  promo: PromoResult;
  totalEur: number;
}

export const COURSE_CATALOG: CourseItem[] = [
  {
    id: "leading-safe",
    slug: "ZxMj9",
    title: "Leading SAFe® 6.0 (SAFe® Agilist)",
    category: "Certification",
    priceEur: 1200,
    duration: "2 Days",
    format: "Live Virtual",
    summary: "Lead Lean-Agile enterprise transformations and PI Planning across ARTs.",
    badge: "Most Popular",
  },
  {
    id: "safe-scrum-master",
    slug: "oCvwe",
    title: "SAFe® 6.0 Scrum Master (SSM)",
    category: "Certification",
    priceEur: 1200,
    duration: "2 Days",
    format: "Live Virtual",
    summary: "Facilitate team-level Agile execution, coaching, and iteration flow in SAFe.",
  },
  {
    id: "safe-popm",
    slug: "Jj6du",
    title: "SAFe® 6.0 Product Owner / Product Manager (POPM)",
    category: "Certification",
    priceEur: 1250,
    duration: "2 Days",
    format: "Live Virtual",
    summary: "Connect customer-centric product strategy to ART backlog execution.",
    badge: "Early Bird Eligible",
  },
  {
    id: "safe-rte",
    slug: "4U8mz",
    title: "SAFe® 6.0 Release Train Engineer (RTE)",
    category: "Certification",
    priceEur: 1500,
    duration: "3 Days",
    format: "Live Virtual",
    summary: "Coach Agile Release Trains, optimize flow, and lead Inspect & Adapt.",
  },
  {
    id: "safe-advanced-sm",
    slug: "wWI52",
    title: "SAFe® 6.0 Advanced Scrum Master (SASM)",
    category: "Certification",
    priceEur: 1300,
    duration: "2 Days",
    format: "Live Virtual",
    summary: "Apply systems thinking, DevOps, and Kanban to scale multi-team coaching.",
  },
  {
    id: "safe-lpm",
    slug: "m6CtM",
    title: "SAFe® 6.0 Lean Portfolio Management (LPM)",
    category: "Certification",
    priceEur: 1450,
    duration: "2 Days",
    format: "Live Virtual",
    summary: "Align strategy, Lean budgets, and investment funding with portfolio flow.",
  },
  {
    id: "safe-for-teams",
    slug: "qbPHN",
    title: "SAFe® 6.0 for Teams (SP)",
    category: "Certification",
    priceEur: 1200,
    duration: "2 Days",
    format: "Live Virtual",
    summary: "Build high-performing Agile teams executing in a PI cadence.",
  },
  {
    id: "safe-devops",
    slug: "SW3aE",
    title: "SAFe® 6.0 DevOps (SDP)",
    category: "Certification",
    priceEur: 1250,
    duration: "2 Days",
    format: "Live Virtual",
    summary: "Optimize the Continuous Delivery Pipeline from exploration to release.",
  },
  {
    id: "safe-apm",
    slug: "DAIN7",
    title: "SAFe® 6.0 Agile Product Management (APM)",
    category: "Certification",
    priceEur: 1500,
    duration: "3 Days",
    format: "Live Virtual",
    summary: "Design innovative products with Design Thinking and continuous exploration.",
  },
  {
    id: "free-safe-workshop",
    slug: "paRLS",
    title: "SAFe® Career & PI Planning Live Workshop",
    category: "Workshop",
    priceEur: 0,
    duration: "90 Mins",
    format: "Live Virtual",
    summary: "Interactive introduction to SAFe roles, certification paths, and PI Planning.",
    badge: "Free Workshop",
  },
  {
    id: "agile-playbook",
    slug: "qyuRY",
    title: "Enterprise Agile Transformation Playbook",
    category: "Playbook",
    priceEur: 0,
    duration: "Digital PDF",
    format: "Instant Download",
    summary: "Actionable checklist and roadmap for leaders launching Agile Release Trains.",
    badge: "Free Resource",
  },
];

export function filterCourses(query: string): CourseItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return COURSE_CATALOG;
  return COURSE_CATALOG.filter(
    (course) =>
      course.title.toLowerCase().includes(normalized) ||
      course.category.toLowerCase().includes(normalized) ||
      course.summary.toLowerCase().includes(normalized)
  );
}

export function calculateCartTotals(items: CartItem[], promoCode: string): CartTotals {
  let itemCount = 0;
  let subtotalEur = 0;

  for (const item of items) {
    if (item.quantity <= 0) continue;
    const course = COURSE_CATALOG.find((c) => c.id === item.courseId);
    if (!course) continue;
    itemCount += item.quantity;
    subtotalEur += course.priceEur * item.quantity;
  }

  const promo = subtotalEur > 0 ? applyPromoCode(subtotalEur, promoCode) : applyPromoCode(0, "");
  return {
    itemCount,
    subtotalEur,
    promo,
    totalEur: promo.finalPriceEur,
  };
}
