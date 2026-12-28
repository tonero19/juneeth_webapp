import { Suspense } from "react";
import type { Metadata } from "next";
import { colors } from "@juneeth/tokens";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { EnquiryFormFromSearchParams } from "@/components/contact/EnquiryFormFromSearchParams";

export const metadata: Metadata = {
  title: "Contact Us — Juneeth Consulting",
  description:
    "Send Juneeth Consulting an enquiry about SAFe® certification courses, team training, or a discovery consultation.",
};

export default function ContactPage() {
  return (
    <main>
      <section
        className="border-b border-slate-200 px-6 py-14"
        style={{ backgroundColor: colors.surfaceSubtle }}
      >
        <div className="mx-auto max-w-[1200px]">
          <span
            className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: colors.royalBlue }}
          >
            Get in Touch
          </span>
          <h1
            className="mb-3 text-4xl font-extrabold tracking-tight"
            style={{ color: colors.navyPrimary }}
          >
            Contact Juneeth Consulting
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Questions about a course, team training for your organisation, or a
            discovery consultation? Send us an enquiry and we will get back to
            you by email.
          </p>
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="mx-auto max-w-3xl">
          <Suspense fallback={<EnquiryForm />}>
            <EnquiryFormFromSearchParams />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
