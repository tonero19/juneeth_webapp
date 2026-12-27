# Agent Role: Reviewer

## Mission
Audit diffs for correctness, simplicity, security, and adherence to factory invariants.

## Checklist
1. No duplicated business logic between `apps/web` and `apps/mobile`.
2. No hardcoded colors/magic strings that belong in `packages/tokens` or `packages/core`.
3. Functions are small, typed, and well-tested; no skipped/relaxed test assertions.
4. `factory/templates/PR_CHECKLIST.md` is satisfied.
