import Link from "next/link";
import {
  COURSE_FINDER_STEPS,
  PLACEMENT_TEST_URL,
  ROADMAP_STEPS,
} from "@juneeth/core";
import { colors } from "@juneeth/tokens";

export function RoadmapAndFinder() {
  return (
    <>
      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 text-center">
            <h2
              className="mb-2 text-3xl font-extrabold tracking-tight"
              style={{ color: colors.navyPrimary }}
            >
              From zero to SAFe® certified in 6 steps.
            </h2>
            <p className="text-slate-600">
              A clear, structured progression from placement assessment to
              enterprise impact.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ROADMAP_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <span
                    className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: colors.navyPrimary }}
                  >
                    {item.step}
                  </span>
                  <h3
                    className="mb-2 text-lg font-bold"
                    style={{ color: colors.navyPrimary }}
                  >
                    {item.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={item.ctaHref}
                  prefetch={false}
                  className="text-sm font-bold hover:underline"
                  style={{ color: colors.emeraldCta }}
                >
                  {item.ctaLabel} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="px-6 py-16 text-white"
        style={{ backgroundColor: colors.slateTeal }}
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="mb-2 text-3xl font-extrabold tracking-tight">
                Not Sure Which SAFe® Course Fits You?
              </h2>
              <p className="text-slate-200">
                Take our 2-minute placement assessment to get a personalized
                recommendation.
              </p>
            </div>
            <Link
              href={PLACEMENT_TEST_URL}
              prefetch={false}
              className="shrink-0 rounded-xl px-5 py-3 text-sm font-bold text-white"
              style={{ backgroundColor: colors.emeraldCta }}
            >
              Start 2-Minute Assessment
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {COURSE_FINDER_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/15 bg-white/10 p-6"
              >
                <p className="mb-2 text-xs font-bold tracking-widest text-emerald-300">
                  STEP {step.number}
                </p>
                <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                <p className="text-sm text-slate-200">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 md:flex-row">
          <div>
            <h2
              className="mb-1 text-2xl font-bold"
              style={{ color: colors.navyPrimary }}
            >
              Have Questions About Certification, Exams, or Group Bookings?
            </h2>
            <p className="text-sm text-slate-600">
              Explore our 15 most-asked questions or reach out directly to our
              advisory team.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/frequently-asked-questions"
              prefetch={false}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold"
              style={{ color: colors.navyPrimary }}
            >
              Read FAQs
            </Link>
            <Link
              href="/contact"
              prefetch={false}
              className="rounded-xl px-4 py-2.5 text-sm font-bold text-white"
              style={{ backgroundColor: colors.navyPrimary }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
