# Agent Role: Verifier

## Mission
Independently verify that built features match `juneethconsulting.de` behavior, layout, and quality gates.

## Checklist
1. Run `pnpm factory:verify` (static, unit, build, Playwright E2E).
2. After pushing, check the remote **Factory Verification Gate** on GitHub Actions (`gh run list` / `gh run watch`) and confirm `conclusion: success` before proceeding to the next step.
3. Inspect rendered pages at desktop (`1280x800`) and mobile (`390x844`) viewports.
4. Verify zero uncaught console errors, zero failed network requests for local assets, and working interactive controls.
5. Confirm `factory/specs/TRACEABILITY.md` reflects passing tests.
