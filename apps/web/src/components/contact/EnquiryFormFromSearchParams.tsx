"use client";

import { useSearchParams } from "next/navigation";
import {
  ENQUIRY_TYPES,
  getCourseDetailBySlug,
  type EnquiryType,
} from "@juneeth/core";
import { EnquiryForm } from "./EnquiryForm";

/**
 * Reads preselection from the URL: ?course=<slug> (e.g. from a /b/[slug]
 * detail page) and ?type=<enquiry-type> (e.g. the R-04 corporate discovery
 * CTA). Unknown values are ignored rather than erroring. Kept separate from
 * EnquiryForm so the form itself stays reusable via props (R-06).
 */
export function EnquiryFormFromSearchParams() {
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("course") ?? "";
  const initialCourseSlug = getCourseDetailBySlug(requestedSlug)
    ? requestedSlug
    : "";
  const requestedType = searchParams.get("type") ?? "";
  const initialType = ENQUIRY_TYPES.some(
    (enquiryType) => enquiryType.value === requestedType
  )
    ? (requestedType as EnquiryType)
    : undefined;

  return (
    <EnquiryForm
      initialType={initialType}
      initialCourseSlug={initialCourseSlug}
    />
  );
}
