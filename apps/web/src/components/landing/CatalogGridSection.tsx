"use client";

import { useState } from "react";
import Link from "next/link";
import { COURSE_CATALOG, type CourseCategory } from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { useShell } from "../ShellContext";

const CATEGORIES: Array<"All" | CourseCategory> = [
  "All",
  "Certification",
  "Workshop",
  "Playbook",
];

export function CatalogGridSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | CourseCategory>("All");
  const { addToCart } = useShell();

  const visibleCourses =
    selectedCategory === "All"
      ? COURSE_CATALOG
      : COURSE_CATALOG.filter((c) => c.category === selectedCategory);

  return (
    <section id="catalog" className="px-6 py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              className="mb-2 text-3xl font-extrabold tracking-tight"
              style={{ color: colors.navyPrimary }}
            >
              SAFe® Certification Courses & Resources
            </h2>
            <p className="text-slate-600">
              Live virtual cohorts (€1,200–€1,500), free workshops, and
              transformation playbooks.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition"
                  style={{
                    backgroundColor: active ? colors.navyPrimary : "#ffffff",
                    color: active ? "#ffffff" : colors.slateTeal,
                    borderColor: active ? colors.navyPrimary : "#cbd5e1",
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    {course.category} · {course.duration}
                  </span>
                  {course.badge && (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                      style={{ backgroundColor: colors.blueAccent }}
                    >
                      {course.badge}
                    </span>
                  )}
                </div>

                <h3
                  className="mb-2 text-lg font-bold leading-snug"
                  style={{ color: colors.navyPrimary }}
                >
                  <Link href={`/b/${course.slug}`} prefetch={false} className="hover:underline">
                    {course.title}
                  </Link>
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">
                  {course.summary}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <span
                  className="text-lg font-extrabold"
                  style={{ color: colors.navyPrimary }}
                >
                  {course.priceEur === 0 ? "Free" : `€${course.priceEur}`}
                </span>
                <div className="flex gap-2">
                  <Link
                    href={`/b/${course.slug}`}
                    prefetch={false}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Details
                  </Link>
                  <button
                    type="button"
                    onClick={() => addToCart(course.id)}
                    className="rounded-lg px-3.5 py-1.5 text-xs font-bold text-white transition"
                    style={{ backgroundColor: colors.emeraldCta }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
