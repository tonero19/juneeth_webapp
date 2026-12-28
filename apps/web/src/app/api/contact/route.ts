import { NextResponse } from "next/server";
import { validateEnquiry, type EnquiryInput } from "@juneeth/core";
import {
  EnquiryDeliveryNotConfiguredError,
  sendEnquiryEmail,
} from "@/lib/send-enquiry-email";

/**
 * POST /api/contact — validates an enquiry server-side and delivers it by
 * email to the configured inbox (R-05). Personal data is never logged.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const payload = (body ?? {}) as Record<string, unknown>;

  // Honeypot: people never see or fill this field; bots do. Pretend success
  // so the submission is silently dropped.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const input: EnquiryInput = {
    name: typeof payload.name === "string" ? payload.name.trim() : "",
    email: typeof payload.email === "string" ? payload.email.trim() : "",
    organisation:
      typeof payload.organisation === "string" && payload.organisation.trim()
        ? payload.organisation.trim()
        : undefined,
    type: payload.type as EnquiryInput["type"],
    courseSlug:
      typeof payload.courseSlug === "string" && payload.courseSlug
        ? payload.courseSlug
        : undefined,
    message: typeof payload.message === "string" ? payload.message.trim() : "",
  };

  const errors = validateEnquiry(input);
  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  try {
    await sendEnquiryEmail(input);
  } catch (error) {
    if (error instanceof EnquiryDeliveryNotConfiguredError) {
      return NextResponse.json(
        { ok: false, error: "Enquiry delivery is not configured yet." },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { ok: false, error: "Your enquiry could not be sent. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
