"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  filterCourses,
  SITE_METADATA,
  type CourseCategory,
} from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { useShell } from "../ShellContext";

type SortMode = "featured" | "price-asc" | "price-desc";
const CATEGORIES: Array<"All" | CourseCategory> = [
  "All",
  "Certification",
  "Workshop",
  "Playbook",
];

export function CoursesCatalogView() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | CourseCategory>("All");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const { addToCart } = useShell();

  const courses = useMemo(() => {
    const filtered = filterCourses(query).filter((c) =>
      category === "All" ? true : c.category === category
    );
    if (sortMode === "price-asc") {
      return [...filtered].sort((a, b) => a.priceEur - b.priceEur);
    }
    if (sortMode === "price-desc") {
      return [...filtered].sort((a, b) => b.priceEur - a.priceEur);
    }
    return filtered;
  }, [query, category, sortMode]);

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition"
                  style={{
                    backgroundColor: active ? colors.navyPrimary : "#ffffff",
                    color: active ? "#ffffff" : colors.slateTeal,
                    borderColor: active ? colors.navyPrimary : "#cbd5e1",
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              aria-label="Filter trainings"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter trainings..."
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0f3a77]"
            />
            <select
              aria-label="Sort trainings"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-[#0f3a77]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <p className="mb-4 text-xs font-semibold text-slate-500">
          Showing {courses.length} trainings & resources · Use{" "}
          <span className="font-bold text-[#0f3a77]">
            {SITE_METADATA.promoCode}
          </span>{" "}
          in cart for €150 off paid certifications.
        </p>

        {courses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            No trainings match your current filter.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                      {course.category} · {course.duration} · {course.format}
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

                  <h2
                    className="mb-2 text-lg font-bold leading-snug"
                    style={{ color: colors.navyPrimary }}
                  >
                    <Link
                      href={`/b/${course.slug}`}
                      prefetch={false}
                      className="hover:underline"
                    >
                      {course.title}
                    </Link>
                  </h2>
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
                      className="rounded-lg px-3.5 py-1.5 text-xs font-bold text-white"
                      style={{ backgroundColor: colors.emeraldCta }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
