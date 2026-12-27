# Feature Spec: Landing Page & Global Shell (`R-01`)

- **Spec ID**: `R-01`
- **Target Route(s)**: `/`
- **Platforms**: Web (`apps/web`), Mobile (`apps/mobile`)

## 1. User Story & Acceptance Criteria
- [x] Announcement bar displays `EARLYBIRD150` offer with copy-to-clipboard action.
- [x] Responsive header with desktop nav (9 links), Search modal, Cart drawer, `Take Placement Test` CTA, and mobile hamburger drawer.
- [x] Hero section with headline, primary CTAs, and interactive simulated Live Metrics Dashboard card.
- [x] Path Selector (`For Professionals` / `For Organisations`), Value Comparison (`VS`), 6-Step Certification Roadmap, 3-Step Course Finder, FAQ Strip, and 11-item SAFe® Catalog Grid.
- [x] 3-column Footer (`Company`, `Training`, `Support & Legal`) and dismissible Cookie Consent banner.

## 2. Shared Core Contracts (`packages/core`)
- `NAV_LINKS`, `FOOTER_COLUMNS`, `COURSE_CATALOG` (11 items), `ROADMAP_STEPS` (6 steps), `VALUE_COMPARISON`, `HERO_METRICS`
- `calculateCartTotals(items, promoCode)` reusing `applyPromoCode`

## 3. UI & Token Mapping (`packages/tokens`)
- Uses `colors`, `typography`, and `layout` from `@juneeth/tokens`.

## 4. Verification Plan
- Unit tests (`packages/core/src/index.test.ts`): Catalog count/integrity, cart totals with `EARLYBIRD150`, roadmap steps.
- E2E (`apps/web/tests/e2e/landing.spec.ts`): All 7 sections visible, search modal filters courses, cart drawer adds/removes items & applies `EARLYBIRD150`, mobile menu opens, zero console/page errors.
