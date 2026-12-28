import nodemailer from "nodemailer";
import {
  ENQUIRY_TYPES,
  getCourseDetailBySlug,
  type EnquiryInput,
} from "@juneeth/core";

export class EnquiryDeliveryNotConfiguredError extends Error {
  constructor() {
    super("Enquiry email delivery is not configured.");
    this.name = "EnquiryDeliveryNotConfiguredError";
  }
}

/**
 * Delivers a validated enquiry by email to the Juneeth Consulting inbox.
 * Server-side only. Inbox address and SMTP credentials come from environment
 * configuration (see apps/web/.env.example) — never hard-coded, never
 * exposed to the client. Throws EnquiryDeliveryNotConfiguredError when the
 * required environment variables are missing.
 */
export async function sendEnquiryEmail(input: EnquiryInput): Promise<void> {
  const inbox = process.env.ENQUIRY_INBOX_EMAIL;
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!inbox || !host || !user || !pass) {
    throw new EnquiryDeliveryNotConfiguredError();
  }

  const port = Number(process.env.SMTP_PORT ?? "587");
  const from = process.env.SMTP_FROM ?? user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const typeLabel =
    ENQUIRY_TYPES.find((type) => type.value === input.type)?.label ?? input.type;
  const course = input.courseSlug
    ? getCourseDetailBySlug(input.courseSlug)
    : undefined;

  const subject = course
    ? `[Juneeth enquiry] ${typeLabel} — ${course.title}`
    : `[Juneeth enquiry] ${typeLabel}`;

  const lines = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    input.organisation ? `Organisation: ${input.organisation}` : null,
    `Enquiry type: ${typeLabel}`,
    course ? `Course of interest: ${course.title} (${course.slug})` : null,
    "",
    input.message,
  ].filter((line): line is string => line !== null);

  await transporter.sendMail({
    from,
    to: inbox,
    replyTo: input.email,
    subject,
    text: lines.join("\n"),
  });
}
