"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_METADATA, type CourseDetail } from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { useShell } from "../ShellContext";
import { TransformationCanvas } from "./TransformationCanvas";

export function CourseDetailView({ course }: { course: CourseDetail }) {
  const [showAllDates, setShowAllDates] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState(
    course.sessions[0]?.id ?? ""
  );
  const [copiedPromo, setCopiedPromo] = useState(false);
  const { addToCart } = useShell();

  const visibleSessions = showAllDates
    ? course.sessions
    : course.sessions.slice(0, 2);
  const hiddenCount = Math.max(0, course.sessions.length - 2);

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard?.writeText(SITE_METADATA.promoCode);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
    setCopiedPromo(true);
    setTimeout(() => setCopiedPromo(false), 2000);
  };

  return (
    <main>
      <section
        className="border-b border-slate-200 px-6 py-14"
        style={{ backgroundColor: colors.surfaceSubtle }}
      >
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Link
              href="/courses"
              className="mb-4 inline-block text-xs font-bold uppercase tracking-wider hover:underline"
              style={{ color: colors.emeraldCta }}
            >
              ← Back to All Trainings
            </Link>

            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-bold text-white"
                style={{ backgroundColor: colors.royalBlue }}
              >
                {course.category}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
                {course.duration} · {course.format}
              </span>
              {course.includesExam && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  Includes Official SAFe® Exam
                </span>
              )}
            </div>

            <h1
              className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl"
              style={{ color: colors.navyPrimary }}
            >
              {course.title}
            </h1>
            <p className="mb-6 text-base leading-relaxed text-slate-600">
              {course.summary}
            </p>

            <TransformationCanvas />
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-baseline justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Course Investment
                </p>
                <p
                  className="text-3xl font-extrabold"
                  style={{ color: colors.navyPrimary }}
                >
                  {course.priceEur === 0 ? "Free" : `€${course.priceEur}`}
                </p>
              </div>
              {course.priceEur > 0 && (
                <button
                  type="button"
                  onClick={handleCopyPromo}
                  className="rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 transition hover:bg-sky-100"
                >
                  {copiedPromo
                    ? "Copied EARLYBIRD150!"
                    : `Copy ${SITE_METADATA.promoCode} (-€150)`}
                </button>
              )}
            </div>

            {course.sessions.length > 0 && (
              <div className="mb-5">
                <p
                  className="mb-2 text-xs font-bold uppercase tracking-wider"
                  style={{ color: colors.navyPrimary }}
                >
                  Select Upcoming Cohort
                </p>
                <ul className="space-y-2">
                  {visibleSessions.map((session) => {
                    const selected = selectedSessionId === session.id;
                    return (
                      <li key={session.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedSessionId(session.id)}
                          className="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition"
                          style={{
                            borderColor: selected
                              ? colors.navyPrimary
                              : "#e2e8f0",
                            backgroundColor: selected ? "#f0f7ff" : "#ffffff",
                          }}
                        >
                          <div>
                            <p className="font-bold text-slate-800">
                              {session.dateLabel}
                            </p>
                            <p className="text-slate-500">{session.timeLabel}</p>
                          </div>
                          <span className="font-semibold text-emerald-700">
                            {session.seatsLeft} seats left
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {hiddenCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAllDates((prev) => !prev)}
                    className="mt-2.5 text-xs font-bold hover:underline"
                    style={{ color: colors.blueAccent }}
                  >
                    {showAllDates
                      ? "− Show Fewer Dates"
                      : `+ View ${hiddenCount} More Dates`}
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => addToCart(course.id)}
              className="w-full rounded-xl py-3.5 text-sm font-bold text-white transition"
              style={{ backgroundColor: colors.emeraldCta }}
            >
              {course.priceEur === 0
                ? "Reserve Free Access"
                : "Add Course to Cart"}
            </button>
          </aside>
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <h2
              className="mb-4 text-xl font-bold"
              style={{ color: colors.navyPrimary }}
            >
              What You Will Learn
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {course.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="font-bold"
                    style={{ color: colors.emeraldCta }}
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <h2
              className="mb-4 text-xl font-bold"
              style={{ color: colors.navyPrimary }}
            >
              Who Should Attend
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {course.audience.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="font-bold"
                    style={{ color: colors.blueAccent }}
                  >
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
