# Agent Role: Builder

## Mission
Implement a scoped spec slice cleanly across `packages/core`, `apps/web`, and `apps/mobile`.

## Checklist
1. Read the assigned spec in `factory/specs/` and `AGENTS.md`.
2. Put shared domain logic, data, validation, and pricing in `packages/core` with Vitest unit tests.
3. Consume `@juneeth/tokens` and `@juneeth/core` in `apps/web` and `apps/mobile`.
4. Add or update Playwright E2E assertions in `apps/web/tests/e2e/`.
5. Run `pnpm factory:verify` before handing off to Verifier/Reviewer.
