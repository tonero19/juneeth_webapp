# Traceability Matrix

Tracks every specification ID from `ROUTES.md` and `PRD.md` to its implementation and verification harness.

| Spec ID | Description | Shared Core (`packages/core`) | Web (`apps/web`) | Mobile (`apps/mobile`) | Harness Test | Status |
| --- | --- | --- | --- | --- | --- | --- |
| F-00 | Software Factory Health Check | `src/index.ts` | `src/app/page.tsx` | `src/App.tsx` | `packages/core/src/index.test.ts`, `apps/web/tests/e2e/smoke.spec.ts` | Active |
| R-01 | Landing Page (`/`) | `src/catalog.ts`, `src/navigation.ts`, `src/landing.ts` | `src/app/page.tsx`, `src/components/*` | `src/App.tsx` | `packages/core/src/index.test.ts`, `apps/web/tests/e2e/landing.spec.ts` | Active |
| R-02 | Trainings Catalog (`/courses`) | `src/catalog.ts`, `src/placement.ts` | `src/app/courses/page.tsx`, `src/components/courses/*` | `src/App.tsx` | `packages/core/src/index.test.ts`, `apps/web/tests/e2e/courses.spec.ts` | Active |
| R-03 | Course Detail (`/b/[slug]`) | `src/catalog.ts`, `src/course-details.ts` | `src/app/b/[slug]/page.tsx`, `src/components/courses/CourseDetailView.tsx` | `src/App.tsx` | `packages/core/src/index.test.ts`, `apps/web/tests/e2e/course-detail.spec.ts` | Active |
| R-04 | Corporate (`/corporate`) | `src/corporate.ts`, `src/landing.ts` (metrics) | `src/app/corporate/page.tsx`, `src/components/corporate/*` | — (web-only for now) | `packages/core/src/index.test.ts`, `apps/web/tests/e2e/corporate.spec.ts` | Active |
| R-05 | Contact & Enquiry Form (`/contact`) | `src/enquiry.ts` | `src/app/contact/page.tsx`, `src/components/contact/*`, `src/app/api/contact/route.ts`, `src/lib/send-enquiry-email.ts` | — (web-only for now) | `packages/core/src/index.test.ts`, `apps/web/tests/e2e/contact.spec.ts` | Active |
