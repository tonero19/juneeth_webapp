# Feature Spec: Course & Resource Detail Pages (`/b/[slug]`, `R-03`)

- **Spec ID**: `R-03`
- **Target Route(s)**: `/b/[slug]` (11 static slugs: `ZxMj9`, `oCvwe`, `Jj6du`, `4U8mz`, `wWI52`, `m6CtM`, `qbPHN`, `SW3aE`, `DAIN7`, `paRLS`, `qyuRY`)
- **Platforms**: Web (`apps/web`), Shared Core (`packages/core`)

## 1. User Story & Acceptance Criteria
- [x] Statically generates all 11 `/b/[slug]` course & resource pages and returns 404 for unknown slugs.
- [x] Displays course hero, duration/format/price, learning outcomes, and target audience.
- [x] Expandable cohort session dates list (`+ View 4 More Dates`) with selectable session.
- [x] One-click copy `EARLYBIRD150` promo code banner on paid courses.
- [x] Interactive cursor-reactive particle canvas ("THE TRANSFORMATION · CHAOS").
- [x] `Add to Cart` action opens the Cart Drawer with the course added.

## 2. Shared Core Contracts (`packages/core`)
- `CourseDetail`, `CourseSession`, `getCourseDetailBySlug(slug)`, `getAllCourseSlugs()` in `packages/core/src/course-details.ts`.

## 3. Verification Plan
- Unit tests (`packages/core/src/index.test.ts`): All 11 `COURSE_CATALOG` slugs resolve via `getCourseDetailBySlug`, unknown slug returns `undefined`.
- E2E (`apps/web/tests/e2e/course-detail.spec.ts`): `/b/Jj6du` renders, expands `+ View 4 More Dates`, copies `EARLYBIRD150`, adds to cart, zero console/page errors.
