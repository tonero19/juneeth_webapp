import Link from "next/link";
import { colors } from "@juneeth/tokens";
import { LiveMetricsCard } from "./LiveMetricsCard";

export function HeroSection() {
  return (
    <section
      className="border-b border-slate-200 px-6 py-16 lg:py-24"
      style={{
        backgroundColor: colors.surfaceSubtle,
        backgroundImage:
          "radial-gradient(#cbd5e1 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2">
        <div>
          <span
            className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: colors.royalBlue }}
          >
            SAFe® 6.0 Training & Agile Consultancy
          </span>
          <h1
            className="mb-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
            style={{ color: colors.navyPrimary }}
          >
            We help leaders build high-performing agile organisations that
            scale.
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Live virtual SAFe® certification cohorts, hands-on PI Planning
            simulations, and enterprise Agile transformation coaching led by
            active SAFe® Practice Consultants.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/courses"
              prefetch={false}
              className="rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-sm transition"
              style={{ backgroundColor: colors.emeraldCta }}
            >
              Explore Trainings
            </Link>
            <Link
              href="/corporate"
              prefetch={false}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold transition hover:bg-slate-50"
              style={{ color: colors.navyPrimary }}
            >
              Enterprise Solutions
            </Link>
          </div>
        </div>

        <LiveMetricsCard />
      </div>
    </section>
  );
}
