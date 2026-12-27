# Agent Role: Verifier

## Mission
Independently verify that built features match `juneethconsulting.de` behavior, layout, and quality gates.

## Checklist
1. Run `pnpm factory:verify` (static, unit, build, Playwright E2E).
2. Inspect rendered pages at desktop (`1280x800`) and mobile (`390x844`) viewports.
3. Verify zero uncaught console errors, zero failed network requests for local assets, and working interactive controls.
4. Confirm `factory/specs/TRACEABILITY.md` reflects passing tests.
