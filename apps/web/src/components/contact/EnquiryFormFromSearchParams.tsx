"use client";

import { useSearchParams } from "next/navigation";
import { getCourseDetailBySlug } from "@juneeth/core";
import { EnquiryForm } from "./EnquiryForm";

/**
 * Reads ?course=<slug> preselection (e.g. from a /b/[slug] detail page).
 * Unknown slugs are ignored rather than erroring. Kept separate from
 * EnquiryForm so the form itself stays reusable via props (R-06).
 */
export function EnquiryFormFromSearchParams() {
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("course") ?? "";
  const initialCourseSlug = getCourseDetailBySlug(requestedSlug)
    ? requestedSlug
    : "";

  return <EnquiryForm initialCourseSlug={initialCourseSlug} />;
}
