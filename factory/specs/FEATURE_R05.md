# Feature Spec: Contact & Multi-field Enquiry Form (`/contact`, `R-05`)

- **Spec ID**: `R-05`
- **Target Route(s)**: `/contact`
- **Platforms**: Web (`apps/web`), Shared Core (`packages/core`)
- **Priority**: P1 (per `factory/specs/ROUTES.md`)
- **Status**: Implemented (web) — email delivery requires environment configuration, see `apps/web/.env.example`

## 1. User Story & Acceptance Criteria

As an individual professional or enterprise decision-maker (PRD personas 1–2),
I want to send Juneeth Consulting an enquiry about a course, team training, or
a discovery consultation, so I can take the next step from any page that
brought me here.

- [x] `/contact` renders statically with SEO metadata (title, description) and
      returns no console or page errors.
- [x] Enquiry form collects: name, email, organisation (optional), enquiry
      type (course / team training / discovery consultation / other), course
      of interest (optional, populated from the existing catalog), and message.
- [x] Arriving with a course preselected (e.g. `/contact?course=<slug>` from a
      `/b/[slug]` detail page, `R-03`) pre-fills the course field; an unknown
      slug is ignored rather than erroring.
- [x] Validation runs before submit: required fields present, email format
      valid, message within length bounds; errors are shown inline next to the
      field and announced accessibly, and no submission is sent while invalid.
- [ ] On valid submit the enquiry is delivered by email to the Juneeth
      Consulting inbox (address configured server-side, never hard-coded or
      exposed client-side), with the enquirer's email as reply-to and the
      enquiry type / course in the subject line. The user sees a clear
      success confirmation without losing the page context.
- [x] On delivery failure the user sees an error with a retry path, and their
      entered text is preserved.
- [x] Spam protection is in place (honeypot and/or provider challenge) without
      blocking legitimate enquiries, and no personal data is logged client-side.
- [x] Privacy notice is linked next to the submit action (full legal pages are
      `R-15`; link target may be a placeholder until then, tracked as a
      launch blocker).
- [x] Form is fully usable by keyboard, labels are associated with inputs, and
      the page is responsive with no horizontal overflow on mobile widths.
- [x] `factory/specs/ROUTES.md` status for `R-05` and the `TRACEABILITY.md`
      row are updated in the same change that implements this spec.
- [ ] The `R-04` (`/corporate`) discovery-consultation CTA is pointed at this
      form when both slices have landed.....

## 2. Shared Core Contracts (`packages/core`)

New module `packages/core/src/enquiry.ts`, exported from `src/index.ts`:

- `EnquiryType` — `'course' | 'team-training' | 'discovery-consultation' | 'other'`
- `EnquiryInput` — `{ name, email, organisation?, type, courseSlug?, message }`
- `EnquiryValidationError` — `{ field, message }`
- `validateEnquiry(input): EnquiryValidationError[]` — pure validation:
  required fields, email format, message length, and `courseSlug`, when
  present, must resolve via `getCourseDetailBySlug` from `course-details.ts`
- `ENQUIRY_TYPES` — display labels for the type selector, in display order

Delivery is by email to the Juneeth Consulting inbox for now (no CRM or form
provider). It lives in the web app, not core — a server-side route/action
validates with `validateEnquiry`, then sends via the configured mail
transport, with the inbox address and credentials supplied by environment
configuration. Core stays pure and testable, matching `placement.ts` and
`catalog.ts`. The delivery function takes the validated `EnquiryInput` so a
CRM/provider can replace email later without touching the form or core.

## 3. UI & Token Mapping (`packages/tokens`)

- Page: `apps/web/src/app/contact/page.tsx`
- Components: `apps/web/src/components/contact/*`
  (enquiry form, field error display, success/error states)
- Form component is built for reuse: `R-06` (`/frequently-asked-questions`)
  embeds the same enquiry form, so it takes props for preselected type/course
  rather than reading the URL itself.
- Use existing brand palette, typography, and spacing tokens from
  `packages/tokens`; match the global shell from `R-01`.

## 4. Verification Plan

- Unit tests (`packages/core/src/index.test.ts`):
  - `validateEnquiry` accepts a complete valid enquiry.
  - Missing name/email/message, malformed email, and over-length message each
    produce a field error.
  - Unknown `courseSlug` produces an error; every catalog slug is accepted.
- E2E (`apps/web/tests/e2e/contact.spec.ts`):
  - `/contact` renders the form with all fields and the privacy link.
  - Submitting empty/invalid data shows inline errors and sends nothing.
  - `/contact?course=Jj6du` pre-fills that course; unknown slug does not error.
  - Valid submit (against a stubbed delivery endpoint) shows the success
    confirmation; a stubbed failure shows the error and preserves input.
  - Zero console/page errors, matching the `R-01`–`R-03` e2e pattern.

## 5. Out of Scope

- FAQ accordions and the FAQ-page embedding of the form — that is `R-06`,
  which reuses this slice's form component.
- Newsletter signup, live chat (Tawk.to), and WhatsApp link — separate
  integrations per the PRD.
- Mobile (`apps/mobile`) contact screen — mobile parity is a separate
  decision; traceability should note web-only until then.
- Legal page content (`R-15`) beyond linking to it.

## 6. Open Questions

1. Which inbox address receives enquiries, and which mail transport sends
   them (existing mailbox SMTP, or a transactional provider)? Address and
   credentials go in environment configuration, not the repo.
2. Should course enquiries also offer the Cal.eu booking link as an
   alternative next step on the success screen?
3. Expected response-time promise to show on the success confirmation
   (e.g. "within two working days"), if any?
