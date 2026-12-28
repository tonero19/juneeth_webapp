import Link from "next/link";
import { CORPORATE_DISCOVERY_CTA_HREF } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

/**
 * R-04 closing CTA: discovery consultation via the R-05 enquiry form with
 * the enquiry type pre-selected.
 */
export function ConsultationCta() {
  return (
    <section className="px-6 py-14">
      <div
        className="mx-auto max-w-[1200px] rounded-2xl px-6 py-10 text-center shadow-sm"
        style={{ backgroundColor: colors.navyPrimary }}
      >
        <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-white">
          Start with a discovery consultation
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-base text-slate-200">
          Tell us where your organisation is today and where you want to get
          to. We will reply by email to arrange the conversation — no
          obligation, no hard sell.
        </p>
        <Link
          href={CORPORATE_DISCOVERY_CTA_HREF}
          prefetch={false}
          className="inline-block rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-sm transition"
          style={{ backgroundColor: colors.emeraldCta }}
        >
          Book a discovery consultation
        </Link>
      </div>
    </section>
  );
}
