import { COURSE_CATALOG, type CourseItem } from "./catalog";

export interface CourseSession {
  id: string;
  dateLabel: string;
  timeLabel: string;
  seatsLeft: number;
}

export interface CourseDetail extends CourseItem {
  outcomes: string[];
  audience: string[];
  includesExam: boolean;
  sessions: CourseSession[];
}

const DEFAULT_SESSIONS: CourseSession[] = [
  { id: "s1", dateLabel: "Jan 15–16, 2027", timeLabel: "09:00–17:00 CET", seatsLeft: 5 },
  { id: "s2", dateLabel: "Jan 29–30, 2027", timeLabel: "09:00–17:00 CET", seatsLeft: 8 },
  { id: "s3", dateLabel: "Feb 12–13, 2027", timeLabel: "09:00–17:00 CET", seatsLeft: 10 },
  { id: "s4", dateLabel: "Feb 26–27, 2027", timeLabel: "09:00–17:00 CET", seatsLeft: 12 },
  { id: "s5", dateLabel: "Mar 12–13, 2027", timeLabel: "09:00–17:00 CET", seatsLeft: 9 },
  { id: "s6", dateLabel: "Mar 26–27, 2027", timeLabel: "09:00–17:00 CET", seatsLeft: 14 },
];

const OUTCOMES_BY_CATEGORY: Record<CourseItem["category"], string[]> = {
  Certification: [
    "Master SAFe® 6.0 principles, Lean-Agile mindset, and ART execution",
    "Practice real-world PI Planning and backlog prioritization scenarios",
    "Includes official SAFe® Studio access and 1st-attempt certification exam fee",
    "Earn 16 PDUs / SEUs upon completing the live virtual cohort",
  ],
  Workshop: [
    "Understand how SAFe® roles collaborate during a Program Increment",
    "Live Q&A with an active SAFe® Practice Consultant (SPC)",
    "Actionable career & certification roadmap for your next step",
  ],
  Playbook: [
    "Step-by-step ART launch readiness checklist",
    "Executive alignment templates and PI Planning agenda",
    "Instant digital PDF download for leaders and Agile coaches",
  ],
};

const AUDIENCE_BY_CATEGORY: Record<CourseItem["category"], string[]> = {
  Certification: [
    "Agile Leaders, Managers, and Transformation Leads",
    "Scrum Masters, Product Owners, and Product Managers",
    "Enterprise Architects and Delivery Engineers",
  ],
  Workshop: [
    "Professionals exploring their first SAFe® certification",
    "Team members transitioning into scaled Agile delivery",
  ],
  Playbook: [
    "CTOs, VPs of Engineering, and Transformation Leads",
    "Release Train Engineers and Agile Coaches",
  ],
};

export function getAllCourseSlugs(): string[] {
  return COURSE_CATALOG.map((course) => course.slug);
}

export function getCourseDetailBySlug(slug: string): CourseDetail | undefined {
  const course = COURSE_CATALOG.find((c) => c.slug === slug);
  if (!course) return undefined;

  return {
    ...course,
    outcomes: OUTCOMES_BY_CATEGORY[course.category],
    audience: AUDIENCE_BY_CATEGORY[course.category],
    includesExam: course.category === "Certification",
    sessions: course.category === "Playbook" ? [] : DEFAULT_SESSIONS,
  };
}
