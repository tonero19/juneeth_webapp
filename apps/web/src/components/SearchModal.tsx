"use client";

import { useState } from "react";
import Link from "next/link";
import { filterCourses } from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { useShell } from "./ShellContext";

export function SearchModal() {
  const { isSearchOpen, setSearchOpen, addToCart } = useShell();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const results = filterCourses(query);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search courses"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-4 pt-20"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            className="text-lg font-bold"
            style={{ color: colors.navyPrimary }}
          >
            Search SAFe® Courses & Resources
          </h2>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. Scrum Master, Leading SAFe, DevOps..."
          autoFocus
          className="mb-4 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#0f3a77]"
        />

        <ul className="max-h-80 space-y-2 overflow-y-auto">
          {results.map((course) => (
            <li
              key={course.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-3"
            >
              <div>
                <Link
                  href={`/b/${course.slug}`}
                  onClick={() => setSearchOpen(false)}
                  className="text-sm font-bold hover:underline"
                  style={{ color: colors.navyPrimary }}
                >
                  {course.title}
                </Link>
                <p className="text-xs text-slate-500">
                  {course.category} · {course.duration} ·{" "}
                  {course.priceEur === 0 ? "Free" : `€${course.priceEur}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  addToCart(course.id);
                  setSearchOpen(false);
                }}
                className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold text-white"
                style={{ backgroundColor: colors.emeraldCta }}
              >
                Add
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="py-6 text-center text-sm text-slate-500">
              No matching courses found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
