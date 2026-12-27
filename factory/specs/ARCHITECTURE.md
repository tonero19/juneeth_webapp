# Architecture Specification

## 1. Monorepo Topology (`pnpm` Workspaces)

```text
apps/
  web/       -> Next.js (App Router, TypeScript, Tailwind CSS, Playwright)
  mobile/    -> Expo (React Native, TypeScript)
packages/
  core/      -> Pure TypeScript domain models, catalog data, promo engine, validation, Vitest
  tokens/    -> Shared design tokens (colors, typography, spacing, radii)
```

## 2. Dependency Rules
- `packages/tokens` has zero internal dependencies.
- `packages/core` may depend on `packages/tokens` (if needed) and must remain 100% platform-agnostic (no DOM, no `window`, no React Native imports).
- `apps/web` and `apps/mobile` depend on `@juneeth/core` and `@juneeth/tokens`.
- `apps/web` and `apps/mobile` must **never** import from each other.

## 3. Verification Architecture
Every PR and local build passes through 5 deterministic gates:
1. **Static Analysis**: `tsc --noEmit` + `eslint` across all workspaces.
2. **Unit Tests**: `vitest` in `packages/core`.
3. **Build Gate**: `next build` in `apps/web` + package builds.
4. **E2E & Visual Smoke**: Playwright against built `apps/web` (route HTTP 200, zero console/page errors, desktop + mobile viewports).
5. **Traceability**: `factory/specs/TRACEABILITY.md` updated for every implemented route/feature.
