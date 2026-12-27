"use client";

import { useState } from "react";
import Link from "next/link";
import {
  recommendCoursePath,
  type PlacementExperience,
  type PlacementGoal,
  type PlacementRole,
} from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { useShell } from "../ShellContext";

export function PlacementTestSection() {
  const [role, setRole] = useState<PlacementRole>("leader");
  const [experience, setExperience] =
    useState<PlacementExperience>("intermediate");
  const [goal, setGoal] = useState<PlacementGoal>("certify");
  const { addToCart } = useShell();

  const recommendation = recommendCoursePath({ role, experience, goal });

  return (
    <section
      id="placement-test"
      className="border-t border-slate-200 px-6 py-16"
      style={{ backgroundColor: colors.surfaceSubtle }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 max-w-2xl">
          <span
            className="mb-2 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: colors.emeraldCta }}
          >
            2-Minute Placement Test
          </span>
          <h2
            className="mb-2 text-3xl font-extrabold tracking-tight"
            style={{ color: colors.navyPrimary }}
          >
            Find Your Ideal SAFe® Certification Path
          </h2>
          <p className="text-sm text-slate-600">
            Select your current role, experience level, and primary goal to see
            our recommended cohort.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <label
                htmlFor="placement-role"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                1. Your Current Role
              </label>
              <select
                id="placement-role"
                value={role}
                onChange={(e) => setRole(e.target.value as PlacementRole)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f3a77]"
              >
                <option value="leader">Agile Leader / Manager / Executive</option>
                <option value="scrum_master">Scrum Master / Agile Coach</option>
                <option value="product">Product Owner / Product Manager</option>
                <option value="engineer">Engineer / DevOps / Architect</option>
                <option value="newcomer">New to Agile & SAFe®</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="placement-experience"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                2. Agile Experience Level
              </label>
              <select
                id="placement-experience"
                value={experience}
                onChange={(e) =>
                  setExperience(e.target.value as PlacementExperience)
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f3a77]"
              >
                <option value="beginner">Beginner (0–1 years)</option>
                <option value="intermediate">Intermediate (1–3 years)</option>
                <option value="experienced">Experienced (3+ years)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="placement-goal"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                3. Primary Goal
              </label>
              <select
                id="placement-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as PlacementGoal)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f3a77]"
              >
                <option value="certify">Earn a SAFe® 6.0 Certification</option>
                <option value="lead_art">Lead an Agile Release Train (ART)</option>
                <option value="portfolio">Align Lean Portfolio & Budgets</option>
                <option value="explore">Explore SAFe® in a Free Workshop</option>
              </select>
            </div>
          </div>

          <div
            data-testid="placement-result"
            className="flex flex-col justify-between rounded-2xl p-8 text-white shadow-lg"
            style={{ backgroundColor: colors.navyPrimary }}
          >
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                Recommended For You
              </p>
              <h3 className="mb-3 text-2xl font-extrabold">
                {recommendation.course.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-200">
                {recommendation.reason}
              </p>
              <p className="text-sm font-semibold text-emerald-300">
                {recommendation.course.duration} · {recommendation.course.format} ·{" "}
                {recommendation.course.priceEur === 0
                  ? "Free"
                  : `€${recommendation.course.priceEur}`}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addToCart(recommendation.course.id)}
                className="rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                style={{ backgroundColor: colors.emeraldCta }}
              >
                Add Recommended Course
              </button>
              <Link
                href={`/b/${recommendation.course.slug}`}
                prefetch={false}
                className="rounded-xl border border-white/30 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
