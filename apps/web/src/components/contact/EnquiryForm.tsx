"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  COURSE_CATALOG,
  ENQUIRY_TYPES,
  validateEnquiry,
  type EnquiryInput,
  type EnquiryType,
  type EnquiryValidationError,
} from "@juneeth/core";
import { colors } from "@juneeth/tokens";

interface EnquiryFormProps {
  initialType?: EnquiryType;
  initialCourseSlug?: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const inputClassName =
  "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0f3a77]";
const labelClassName =
  "mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600";

/**
 * Reusable enquiry form (R-05). Takes preselection via props rather than
 * reading the URL, so R-06 can embed it on the FAQ page.
 */
export function EnquiryForm({
  initialType = "course",
  initialCourseSlug = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [type, setType] = useState<EnquiryType>(initialType);
  const [courseSlug, setCourseSlug] = useState(initialCourseSlug);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<EnquiryValidationError[]>([]);
  const [status, setStatus] = useState<FormStatus>("idle");

  function errorFor(field: EnquiryValidationError["field"]): string | undefined {
    return errors.find((error) => error.field === field)?.message;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const input: EnquiryInput = {
      name: name.trim(),
      email: email.trim(),
      organisation: organisation.trim() || undefined,
      type,
      courseSlug: courseSlug || undefined,
      message: message.trim(),
    };

    const validationErrors = validateEnquiry(input);
    setErrors(validationErrors);
    if (validationErrors.length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website }),
      });
      const result: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const serverErrors =
          result &&
          typeof result === "object" &&
          "errors" in result &&
          Array.isArray(result.errors)
            ? (result.errors as EnquiryValidationError[])
            : [];
        setErrors(serverErrors);
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function resetForm() {
    setName("");
    setEmail("");
    setOrganisation("");
    setType(initialType);
    setCourseSlug(initialCourseSlug);
    setMessage("");
    setWebsite("");
    setErrors([]);
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <h2
          className="mb-2 text-2xl font-extrabold tracking-tight"
          style={{ color: colors.navyPrimary }}
        >
          Thank you — your enquiry is on its way
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-slate-600">
          We have received your message and will get back to you by email.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="rounded-xl px-5 py-2.5 text-sm font-bold text-white"
          style={{ backgroundColor: colors.emeraldCta }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {status === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          Your enquiry could not be sent. Please check the form and try again —
          your text is still here.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClassName}>
            Full name
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errorFor("name"))}
            aria-describedby={errorFor("name") ? "enquiry-name-error" : undefined}
            className={inputClassName}
          />
          {errorFor("name") && (
            <p id="enquiry-name-error" role="alert" className="mt-1.5 text-sm text-red-700">
              {errorFor("name")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelClassName}>
            Email address
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={errorFor("email") ? "enquiry-email-error" : undefined}
            className={inputClassName}
          />
          {errorFor("email") && (
            <p id="enquiry-email-error" role="alert" className="mt-1.5 text-sm text-red-700">
              {errorFor("email")}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-organisation" className={labelClassName}>
          Organisation (optional)
        </label>
        <input
          id="enquiry-organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          value={organisation}
          onChange={(event) => setOrganisation(event.target.value)}
          aria-invalid={Boolean(errorFor("organisation"))}
          aria-describedby={
            errorFor("organisation") ? "enquiry-organisation-error" : undefined
          }
          className={inputClassName}
        />
        {errorFor("organisation") && (
          <p
            id="enquiry-organisation-error"
            role="alert"
            className="mt-1.5 text-sm text-red-700"
          >
            {errorFor("organisation")}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-type" className={labelClassName}>
            Enquiry type
          </label>
          <select
            id="enquiry-type"
            name="type"
            value={type}
            onChange={(event) => setType(event.target.value as EnquiryType)}
            aria-invalid={Boolean(errorFor("type"))}
            aria-describedby={errorFor("type") ? "enquiry-type-error" : undefined}
            className={inputClassName}
          >
            {ENQUIRY_TYPES.map((enquiryType) => (
              <option key={enquiryType.value} value={enquiryType.value}>
                {enquiryType.label}
              </option>
            ))}
          </select>
          {errorFor("type") && (
            <p id="enquiry-type-error" role="alert" className="mt-1.5 text-sm text-red-700">
              {errorFor("type")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-course" className={labelClassName}>
            Course of interest (optional)
          </label>
          <select
            id="enquiry-course"
            name="courseSlug"
            value={courseSlug}
            onChange={(event) => setCourseSlug(event.target.value)}
            aria-invalid={Boolean(errorFor("courseSlug"))}
            aria-describedby={
              errorFor("courseSlug") ? "enquiry-course-error" : undefined
            }
            className={inputClassName}
          >
            <option value="">No specific course</option>
            {COURSE_CATALOG.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.title}
              </option>
            ))}
          </select>
          {errorFor("courseSlug") && (
            <p
              id="enquiry-course-error"
              role="alert"
              className="mt-1.5 text-sm text-red-700"
            >
              {errorFor("courseSlug")}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelClassName}>
          Message
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={Boolean(errorFor("message"))}
          aria-describedby={errorFor("message") ? "enquiry-message-error" : undefined}
          className={inputClassName}
        />
        {errorFor("message") && (
          <p
            id="enquiry-message-error"
            role="alert"
            className="mt-1.5 text-sm text-red-700"
          >
            {errorFor("message")}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people, tempting to bots. Filled = spam. */}
      <div aria-hidden="true" className="hidden">
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-xl px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"
          style={{ backgroundColor: colors.emeraldCta }}
        >
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-sm text-slate-600">
          By sending, you agree to our{" "}
          <Link
            href="/datenschutzerklarung"
            prefetch={false}
            className="font-semibold underline"
            style={{ color: colors.navyPrimary }}
          >
            Privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
