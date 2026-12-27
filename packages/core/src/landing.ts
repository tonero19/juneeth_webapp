export interface HeroMetricSnapshot {
  label: string;
  businessAgility: number;
  piPredictability: number;
  timeToMarket: string;
  teamEngagement: number;
  portfolioFlow: number;
  piProgress: number;
  aiInsight: string;
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HERO_METRICS_SNAPSHOTS: HeroMetricSnapshot[] = [
  {
    label: "PI 2026.4 · Live ART Telemetry",
    businessAgility: 92,
    piPredictability: 89,
    timeToMarket: "-38%",
    teamEngagement: 94,
    portfolioFlow: 87,
    piProgress: 78,
    aiInsight: "ART predictability improved +14% after Lean Portfolio sync.",
  },
  {
    label: "PI 2026.4 · Release Train Sync",
    businessAgility: 94,
    piPredictability: 91,
    timeToMarket: "-41%",
    teamEngagement: 95,
    portfolioFlow: 90,
    piProgress: 84,
    aiInsight: "Cross-team dependencies resolved 2.3x faster this iteration.",
  },
];

export const VALUE_COMPARISON = {
  realityTitle: "The Reality Most Teams Face",
  realityPoints: [
    "Disconnected teams working on competing priorities",
    "Unpredictable delivery timelines and missed PI objectives",
    "Theory-heavy trainings with zero real-world coaching",
    "Slow decision-making across leadership and delivery",
  ],
  differenceTitle: "The Juneeth Consulting Difference",
  differencePoints: [
    "Aligned Agile Release Trains with measurable PI Predictability",
    "Practitioner-led SAFe® 6.0 courses taught by active SPCs",
    "Hands-on PI Planning simulations and post-class guidance",
    "Tailored enterprise transformation roadmaps that stick",
  ],
} as const;

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    step: 1,
    title: "Assess Your Starting Point",
    description: "Take our 2-minute placement test to match your experience with the right SAFe® role.",
    ctaLabel: "Take Placement Test",
    ctaHref: "/courses#placement-test",
  },
  {
    step: 2,
    title: "Choose Your Certification",
    description: "Pick from Leading SAFe®, SSM, POPM, RTE, LPM, DevOps, or APM live virtual cohorts.",
    ctaLabel: "Browse Trainings",
    ctaHref: "/courses",
  },
  {
    step: 3,
    title: "Learn With Active SPCs",
    description: "Join small-group interactive sessions led by Joy Samson and certified practitioners.",
    ctaLabel: "Meet Trainers",
    ctaHref: "/about-the-trainers",
  },
  {
    step: 4,
    title: "Practice Real PI Planning",
    description: "Apply Lean-Agile principles in realistic simulations, not just slide decks.",
    ctaLabel: "Free Workshop",
    ctaHref: "/free-webinar-pbql",
  },
  {
    step: 5,
    title: "Pass Your SAFe® Exam",
    description: "Receive structured exam prep, study guides, and confidence to certify on your first try.",
    ctaLabel: "View Reviews",
    ctaHref: "/course-reviews",
  },
  {
    step: 6,
    title: "Scale Across Your Org",
    description: "Bring measurable business agility to your enterprise with ongoing coaching.",
    ctaLabel: "Enterprise Solutions",
    ctaHref: "/corporate",
  },
];

export const COURSE_FINDER_STEPS = [
  {
    number: "01",
    title: "Answer 5 Quick Questions",
    description: "Share your current role, Agile background, and career or leadership goals.",
  },
  {
    number: "02",
    title: "Get Your Matched Path",
    description: "Receive an instant recommendation across SAFe® Agilist, SSM, POPM, RTE, or LPM.",
  },
  {
    number: "03",
    title: "Book With Early-Bird Savings",
    description: "Lock in your cohort seat and apply code EARLYBIRD150 for €150 off.",
  },
] as const;
