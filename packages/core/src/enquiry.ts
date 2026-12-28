import { getCourseDetailBySlug } from "./course-details";

export type EnquiryType =
  | "course"
  | "team-training"
  | "discovery-consultation"
  | "other";

export interface EnquiryInput {
  name: string;
  email: string;
  organisation?: string;
  type: EnquiryType;
  courseSlug?: string;
  message: string;
}

export interface EnquiryValidationError {
  field: keyof EnquiryInput;
  message: string;
}

export const ENQUIRY_TYPES: { value: EnquiryType; label: string }[] = [
  { value: "course", label: "Course enquiry" },
  { value: "team-training", label: "Team training" },
  { value: "discovery-consultation", label: "Discovery consultation" },
  { value: "other", label: "Other" },
];

export const ENQUIRY_MESSAGE_MIN_LENGTH = 10;
export const ENQUIRY_MESSAGE_MAX_LENGTH = 2000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates a contact enquiry. Pure and shared by the web form (client-side,
 * before submit) and the delivery endpoint (server-side, before sending).
 * Returns an empty array when the enquiry is valid.
 */
export function validateEnquiry(input: EnquiryInput): EnquiryValidationError[] {
  const errors: EnquiryValidationError[] = [];

  const name = input.name?.trim() ?? "";
  if (!name) {
    errors.push({ field: "name", message: "Please enter your name." });
  } else if (name.length > 100) {
    errors.push({ field: "name", message: "Name must be 100 characters or fewer." });
  }

  const email = input.email?.trim() ?? "";
  if (!email) {
    errors.push({ field: "email", message: "Please enter your email address." });
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  }

  if (input.organisation && input.organisation.trim().length > 100) {
    errors.push({
      field: "organisation",
      message: "Organisation must be 100 characters or fewer.",
    });
  }

  if (!ENQUIRY_TYPES.some((type) => type.value === input.type)) {
    errors.push({ field: "type", message: "Please choose an enquiry type." });
  }

  if (input.courseSlug && !getCourseDetailBySlug(input.courseSlug)) {
    errors.push({
      field: "courseSlug",
      message: "Please choose a course from the list.",
    });
  }

  const message = input.message?.trim() ?? "";
  if (!message) {
    errors.push({ field: "message", message: "Please enter a message." });
  } else if (message.length < ENQUIRY_MESSAGE_MIN_LENGTH) {
    errors.push({
      field: "message",
      message: `Message must be at least ${ENQUIRY_MESSAGE_MIN_LENGTH} characters.`,
    });
  } else if (message.length > ENQUIRY_MESSAGE_MAX_LENGTH) {
    errors.push({
      field: "message",
      message: `Message must be ${ENQUIRY_MESSAGE_MAX_LENGTH} characters or fewer.`,
    });
  }

  return errors;
}
