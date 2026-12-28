import Link from "next/link";
import { getTeamTrainingOptions } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

/**
 * R-04 team training by audience. Every option links into the existing
 * catalog (/courses or /b/[slug]); no corporate-only packages or prices.
 */
export function TeamTraining() {
  return (
    <section
      id="team-training"
      className="border-y border-slate-200 px-6 py-14"
      style={{ backgroundColor: colors.surfaceSubtle }}
    >
      <div className="mx-auto max-w-[1200px]">
        <h2
          className="mb-3 text-3xl font-extrabold tracking-tight"
          style={{ color: colors.navyPrimary }}
        >
          Team training by audience
        </h2>
        <p className="mb-10 max-w-2xl text-base text-slate-600">
          Bring a whole team or cohort: each option below is an existing
          Juneeth Consulting training from the catalog, taught live and
          virtually by active SAFe® Practice Consultants.
        </p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {getTeamTrainingOptions().map((option) => (
            <li
              key={option.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3
                className="mb-2 text-lg font-extrabold tracking-tight"
                style={{ color: colors.navyPrimary }}
              >
                {option.title}
              </h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600">
                {option.audience}
              </p>
              <Link
                href={option.catalogHref}
                prefetch={false}
                className="text-sm font-bold underline"
                style={{ color: colors.emeraldCta }}
              >
                View in catalog
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
