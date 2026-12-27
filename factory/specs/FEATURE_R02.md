# Feature Spec: Trainings & SAFe® Catalog (`/courses`, `R-02`)

- **Spec ID**: `R-02`
- **Target Route(s)**: `/courses` (with `#placement-test` anchor)
- **Platforms**: Web (`apps/web`), Shared Core (`packages/core`)

## 1. User Story & Acceptance Criteria
- [x] Displays full 11-item SAFe® catalog with search query, category filter (`All`, `Certification`, `Workshop`, `Playbook`), and sort (`Featured`, `Price: Low to High`, `Price: High to Low`).
- [x] Supports `Add to Cart` and links to `/b/[slug]` detail pages.
- [x] Interactive **2-Minute Placement Test** (`#placement-test`) recommends the best-fit SAFe® course from `@juneeth/core` based on role, Agile experience, and goal.

## 2. Shared Core Contracts (`packages/core`)
- `PlacementRole`, `PlacementExperience`, `PlacementGoal`, `recommendCoursePath(input)` in `packages/core/src/placement.ts`.

## 3. Verification Plan
- Unit tests (`packages/core/src/index.test.ts`): `recommendCoursePath` across leadership, product, scrum/delivery, and beginner paths.
- E2E (`apps/web/tests/e2e/courses.spec.ts`): `/courses` renders, filters by category & search, runs placement test to get a recommendation, adds to cart, zero console/page errors.
