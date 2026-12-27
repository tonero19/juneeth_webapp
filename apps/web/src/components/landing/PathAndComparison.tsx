import Link from "next/link";
import { VALUE_COMPARISON } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

export function PathAndComparison() {
  return (
    <>
      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 text-center">
            <h2
              className="mb-3 text-3xl font-extrabold tracking-tight"
              style={{ color: colors.navyPrimary }}
            >
              Ready to Start Your SAFe® Journey?
            </h2>
            <p className="text-slate-600">
              Choose the path tailored to your role or organisation, or{" "}
              <Link
                href="/contact"
                prefetch={false}
                className="font-semibold underline"
                style={{ color: colors.blueAccent }}
              >
                book a free consultation
              </Link>
              .
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-emerald-700">
                Individual Career Growth
              </span>
              <h3
                className="mb-3 text-2xl font-bold"
                style={{ color: colors.navyPrimary }}
              >
                For Professionals
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                Earn globally recognized SAFe® 6.0 certifications with live
                instructor-led cohorts, exam prep, and real-world case studies.
              </p>
              <Link
                href="/courses"
                prefetch={false}
                className="inline-block rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                style={{ backgroundColor: colors.emeraldCta }}
              >
                Browse Courses
              </Link>
            </div>

            <div
              className="rounded-2xl p-8 text-white shadow-sm"
              style={{ backgroundColor: colors.navyDeep }}
            >
              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-emerald-300">
                Enterprise Agility
              </span>
              <h3 className="mb-3 text-2xl font-bold">For Organisations</h3>
              <p className="mb-6 text-sm leading-relaxed text-slate-200">
                Launch Agile Release Trains, align leadership around Lean
                Portfolio Management, and upskill entire departments together.
              </p>
              <Link
                href="/corporate"
                prefetch={false}
                className="inline-block rounded-xl bg-white px-5 py-2.5 text-sm font-bold"
                style={{ color: colors.navyPrimary }}
              >
                Enterprise Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-slate-200 px-6 py-16"
        style={{ backgroundColor: colors.surfaceSubtle }}
      >
        <div className="mx-auto max-w-[1200px]">
          <h2
            className="mb-10 text-center text-3xl font-extrabold tracking-tight"
            style={{ color: colors.navyPrimary }}
          >
            Why Juneeth Consulting & Academy?
          </h2>

          <div className="grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-rose-200 bg-white p-7">
              <h3 className="mb-4 text-lg font-bold text-rose-700">
                {VALUE_COMPARISON.realityTitle}
              </h3>
              <ul className="space-y-3 text-sm text-slate-600">
                {VALUE_COMPARISON.realityPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="font-bold text-rose-500">✕</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-center">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-extrabold text-white shadow"
                style={{ backgroundColor: colors.navyPrimary }}
              >
                VS
              </span>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-white p-7">
              <h3
                className="mb-4 text-lg font-bold"
                style={{ color: colors.emeraldCta }}
              >
                {VALUE_COMPARISON.differenceTitle}
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                {VALUE_COMPARISON.differencePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="font-bold"
                      style={{ color: colors.emeraldCta }}
                    >
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
