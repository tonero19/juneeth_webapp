/**
 * R-04 corporate offer content: organisational agility rollout phases and
 * team training options. Static data, matching catalog.ts and landing.ts.
 * Team training links into the existing catalog instead of restating course
 * data; the metrics dashboard reuses HERO_METRICS_SNAPSHOTS from landing.ts.
 */
export interface RolloutPhase {
  id: string;
  title: string;
  summary: string;
  outcomes: string[];
}

export const CORPORATE_ROLLOUT_PHASES: RolloutPhase[] = [
  {
    id: "assess",
    title: "Assess",
    summary:
      "We map your current ways of working, delivery flow, and leadership goals to find where agility will pay off first.",
    outcomes: [
      "Current-state assessment across teams and leadership",
      "Prioritised rollout roadmap with measurable objectives",
    ],
  },
  {
    id: "pilot",
    title: "Pilot",
    summary:
      "One Agile Release Train or value stream goes first, with coaching and training alongside real delivery.",
    outcomes: [
      "Pilot teams trained and coached in a live PI cadence",
      "Baseline metrics for predictability, flow, and engagement",
    ],
  },
  {
    id: "scale",
    title: "Scale",
    summary:
      "What worked in the pilot extends across the organisation, aligned through Lean Portfolio Management.",
    outcomes: [
      "Additional ARTs launched with shared PI Planning",
      "Portfolio flow aligned to strategy and Lean budgets",
    ],
  },
  {
    id: "sustain",
    title: "Sustain",
    summary:
      "Internal coaches and leaders take ownership, with periodic Inspect & Adapt to keep improving.",
    outcomes: [
      "Internal change agents enabled to coach without us",
      "Continuous improvement cadence embedded in the organisation",
    ],
  },
];

export interface TeamTrainingOption {
  id: string;
  title: string;
  audience: string;
  catalogHref: string;
}

const TEAM_TRAINING_OPTIONS: TeamTrainingOption[] = [
  {
    id: "leadership",
    title: "Leading SAFe® for Leadership Teams",
    audience: "Executives and leaders sponsoring the transformation",
    catalogHref: "/b/ZxMj9",
  },
  {
    id: "scrum-teams",
    title: "SAFe® for Teams",
    audience: "Delivery teams joining an Agile Release Train",
    catalogHref: "/b/qbPHN",
  },
  {
    id: "scrum-masters",
    title: "Scrum Master & Advanced Scrum Master",
    audience: "Scrum Masters coaching team-level flow and improvement",
    catalogHref: "/b/oCvwe",
  },
  {
    id: "product-roles",
    title: "Product Owner / Product Manager",
    audience: "Product roles connecting strategy to ART backlog execution",
    catalogHref: "/b/Jj6du",
  },
  {
    id: "release-train",
    title: "Release Train Engineer",
    audience: "RTEs leading PI Planning and Inspect & Adapt across teams",
    catalogHref: "/b/4U8mz",
  },
  {
    id: "full-catalog",
    title: "Full Training Catalog",
    audience: "Browse every live virtual cohort, workshop, and resource",
    catalogHref: "/courses",
  },
];

export function getTeamTrainingOptions(): TeamTrainingOption[] {
  return TEAM_TRAINING_OPTIONS;
}

/** Discovery consultation CTA target: R-05 enquiry form, type pre-selected. */
export const CORPORATE_DISCOVERY_CTA_HREF =
  "/contact?type=discovery-consultation";
