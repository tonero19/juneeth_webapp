# Feature Spec: Enterprise Solutions & Organisational Agility Rollout (`/corporate`, `R-04`)

- **Spec ID**: `R-04`
- **Target Route(s)**: `/corporate`
- **Platforms**: Web (`apps/web`), Shared Core (`packages/core`)
- **Priority**: P1 (per `factory/specs/ROUTES.md`)
- **Status**: Draft — not yet implemented

## 1. User Story & Acceptance Criteria

As an enterprise / organisation decision-maker (PRD persona 2), I want to understand
Juneeth Consulting's corporate Agile transformation offer — consulting, team
training, and discovery consultations — so I can judge fit for my organisation
and take the next step.

- [ ] `/corporate` renders statically with SEO metadata (title, description) and
      returns no console or page errors.
- [ ] Hero section states the enterprise offer (organisational agility rollout)
      with a primary call to action to book a discovery consultation.
- [ ] Simulated live Agile metrics dashboard is shown, reusing the metrics
      pattern from the landing page (`R-01`) rather than duplicating its logic.
- [ ] Organisational agility rollout is presented as a clear sequence of phases
      (e.g. assess → pilot → scale → sustain), each with a short description.
- [ ] Team training options are listed and link into the existing catalog
      (`/courses`, `R-02`) and relevant course detail pages (`/b/[slug]`, `R-03`)
      instead of restating course data.
- [ ] Discovery consultation call to action is present; until `R-05` (`/contact`)
      lands it points to the booking link, and is swapped to the enquiry form
      when `R-05` is implemented.
- [ ] Page is responsive: single-column stacking on mobile widths, no horizontal
      overflow, tap targets remain usable.
- [ ] `factory/specs/ROUTES.md` status for `R-04` and the `TRACEABILITY.md` row
      are updated in the same change that implements this spec.

## 2. Shared Core Contracts (`packages/core`)

New module `packages/core/src/corporate.ts`, exported from `src/index.ts`:

- `RolloutPhase` — `{ id, title, summary, outcomes: string[] }`
- `CORPORATE_ROLLOUT_PHASES: RolloutPhase[]` — ordered rollout sequence
- `TeamTrainingOption` — `{ id, title, audience, catalogHref }`, where
  `catalogHref` references existing catalog routes from `catalog.ts`
- `getTeamTrainingOptions()` — returns the options in display order
- Reuse existing landing metrics types/helpers from `landing.ts` for the
  dashboard; do not fork the metrics model.

All content is static data in core (no fetching), matching `catalog.ts`,
`landing.ts`, and `course-details.ts`.

## 3. UI & Token Mapping (`packages/tokens`)

- Page: `apps/web/src/app/corporate/page.tsx`
- Components: `apps/web/src/components/corporate/*`
  (hero, metrics dashboard, rollout phases, team training, consultation CTA)
- Use existing brand palette, typography, and spacing tokens from
  `packages/tokens`; match the landing page's section rhythm and shell
  (global header/footer from `R-01`).
- Breakpoints: follow the landing page — multi-column sections collapse to a
  single column on small screens.

## 4. Verification Plan

- Unit tests (`packages/core/src/index.test.ts`):
  - `CORPORATE_ROLLOUT_PHASES` is non-empty, ids are unique, order is stable.
  - Every `TeamTrainingOption.catalogHref` resolves to a known route
    (`/courses` or a slug accepted by `getCourseDetailBySlug`).
- E2E (`apps/web/tests/e2e/corporate.spec.ts`):
  - `/corporate` renders hero, metrics dashboard, rollout phases, and team
    training sections.
  - A team training link navigates to `/courses` (or the linked course detail).
  - Discovery consultation CTA is visible and points at the expected target.
  - Zero console/page errors, matching the `R-01`–`R-03` e2e pattern.

## 5. Out of Scope

- Enquiry form and its submission handling — that is `R-05` (`/contact`).
- Mobile (`apps/mobile`) corporate screen — mobile parity is a separate
  decision; traceability should note web-only until then.
- Real metrics data — the dashboard stays simulated, as on `R-01`.

## 6. Open Questions

1. Discovery consultation target: Cal.eu booking link now, enquiry form after
   `R-05`, or both side by side?
2. Which team training options should be featured, and do they map 1:1 to
   existing catalog courses or to corporate-only packages?
3. Any client logos / testimonials cleared for use on this page, or does that
   wait for `R-12` (`/course-reviews`)?
