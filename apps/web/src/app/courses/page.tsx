import type { Metadata } from "next";
import { colors } from "@juneeth/tokens";
import { CoursesCatalogView } from "@/components/courses/CoursesCatalogView";
import { PlacementTestSection } from "@/components/courses/PlacementTestSection";

export const metadata: Metadata = {
  title: "Trainings & SAFe® Certification Courses — Juneeth Consulting",
  description:
    "Browse live virtual SAFe® 6.0 certification courses, free workshops, and take our 2-minute placement test.",
};

export default function CoursesPage() {
  return (
    <main>
      <section
        className="border-b border-slate-200 px-6 py-14"
        style={{ backgroundColor: colors.surfaceSubtle }}
      >
        <div className="mx-auto max-w-[1200px]">
          <span
            className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: colors.royalBlue }}
          >
            Live Virtual Cohorts
          </span>
          <h1
            className="mb-3 text-4xl font-extrabold tracking-tight"
            style={{ color: colors.navyPrimary }}
          >
            SAFe® Certification Trainings & Workshops
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Interactive, practitioner-led SAFe® 6.0 courses designed to help you
            certify with confidence and scale business agility.
          </p>
        </div>
      </section>

      <CoursesCatalogView />
      <PlacementTestSection />
    </main>
  );
}
