# AGENTS.md — Juneeth Consulting Software Factory

This repository is an AI-assisted **Software Factory** for reproducing and evolving [juneethconsulting.de](https://juneethconsulting.de/) across **Web (`apps/web`)** and **Mobile (`apps/mobile`)** from a shared core (`packages/core`) and design system (`packages/tokens`).

## 1. Repository Layout

- `factory/specs/` — Source-of-truth product specs, architecture, routes, design tokens, and traceability matrix.
- `factory/agents/` — Role definitions and execution checklists (`ARCHITECT`, `BUILDER`, `VERIFIER`, `REVIEWER`).
- `factory/harnesses/` — Automated verification gates (`verify.sh`, `verify.ps1`, `visual-audit.config.json`).
- `factory/templates/` — Templates for feature specs and PR checklists.
- `packages/tokens/` — Shared brand colors, typography, spacing, and radii for Web & Mobile.
- `packages/core/` — Shared domain types, course catalog models, promo-code/pricing logic, and route registry.
- `apps/web/` — Next.js (App Router) + TypeScript + Tailwind CSS web application + Playwright E2E harness.
- `apps/mobile/` — Expo (React Native) + TypeScript mobile application.

## 2. Non-Negotiable Factory Rules

1. **Spec-First**: Never implement a route, component, or integration without a matching entry in `factory/specs/ROUTES.md` and `factory/specs/TRACEABILITY.md`.
2. **Shared Core**: Business logic (pricing, promo codes, course catalog, form validation, route metadata) lives in `packages/core` and is never duplicated between `apps/web` and `apps/mobile`.
3. **Token Fidelity**: Colors, typography, and spacing come from `packages/tokens` (matching `factory/specs/DESIGN_TOKENS.md`).
4. **Harness-Gated**: Every change must pass the local factory verification gate AND the remote GitHub Actions **Factory Verification Gate** (`gh run list -R tonero19/juneeth_webapp --limit 1`) before proceeding to the next step:
   - Typecheck (`pnpm typecheck`)
   - Lint (`pnpm lint`)
   - Unit tests (`pnpm test`)
   - Production build (`pnpm build`)
   - E2E & smoke harness (`pnpm test:e2e`)
   - Remote CI status (`gh run list` → `conclusion: success`)
5. **No Unverified Claims**: Report only observed command outputs, file paths, and test results.

## 3. Standard Commands

```bash
pnpm install             # Install workspace dependencies
pnpm factory:verify      # Run all static, unit, build, and E2E harnesses
pnpm typecheck           # Typecheck all apps and packages
pnpm lint                # Lint all workspaces
pnpm test                # Run Vitest unit tests
pnpm build               # Build web & shared packages
pnpm test:e2e            # Run Playwright E2E & visual smoke harness
```
