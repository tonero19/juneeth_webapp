import Link from "next/link";
import { CORPORATE_DISCOVERY_CTA_HREF } from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { LiveMetricsCard } from "@/components/landing/LiveMetricsCard";

/**
 * R-04 hero. Reuses the R-01 LiveMetricsCard (and its HERO_METRICS_SNAPSHOTS
 * model) for the simulated Agile metrics dashboard rather than forking it.
 */
export function CorporateHero() {
  return (
    <section
      className="border-b border-slate-200 px-6 py-16 lg:py-24"
      style={{
        backgroundColor: colors.surfaceSubtle,
        backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2">
        <div>
          <span
            className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: colors.royalBlue }}
          >
            Enterprise Solutions
          </span>
          <h1
            className="mb-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
            style={{ color: colors.navyPrimary }}
          >
            Organisational agility rollout, from first pilot to enterprise scale.
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Juneeth Consulting helps organisations adopt SAFe® with practitioner-led
            consulting, team training, and coaching — measured by predictability,
            flow, and engagement, not slide decks.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={CORPORATE_DISCOVERY_CTA_HREF}
              prefetch={false}
              className="rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-sm transition"
              style={{ backgroundColor: colors.emeraldCta }}
            >
              Book a discovery consultation
            </Link>
            <Link
              href="#team-training"
              prefetch={false}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold transition hover:bg-slate-50"
              style={{ color: colors.navyPrimary }}
            >
              Team training options
            </Link>
          </div>
        </div>

        <div aria-label="Simulated live Agile metrics dashboard">
          <LiveMetricsCard />
        </div>
      </div>
    </section>
  );
}
