import { CORPORATE_ROLLOUT_PHASES } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

/**
 * R-04 rollout sequence. Outcomes stand in for client logos/testimonials
 * until R-12; the page makes no unverified claims.
 */
export function RolloutPhases() {
  return (
    <section className="px-6 py-14">
      <div className="mx-auto max-w-[1200px]">
        <h2
          className="mb-3 text-3xl font-extrabold tracking-tight"
          style={{ color: colors.navyPrimary }}
        >
          How the rollout works
        </h2>
        <p className="mb-10 max-w-2xl text-base text-slate-600">
          Four phases, each producing something concrete before the next one
          starts — so you can judge progress at every step.
        </p>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORPORATE_ROLLOUT_PHASES.map((phase, index) => (
            <li
              key={phase.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span
                className="mb-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold text-white"
                style={{ backgroundColor: colors.royalBlue }}
              >
                Phase {index + 1}
              </span>
              <h3
                className="mb-2 text-xl font-extrabold tracking-tight"
                style={{ color: colors.navyPrimary }}
              >
                {phase.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-600">
                {phase.summary}
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {phase.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-2">
                    <span aria-hidden="true" style={{ color: colors.emeraldCta }}>
                      ✓
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
