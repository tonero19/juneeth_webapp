#!/usr/bin/env bash
set -euo pipefail

echo "==> [1/5] Typecheck"
pnpm typecheck

echo "==> [2/5] Lint"
pnpm lint

echo "==> [3/5] Unit Tests"
pnpm test

echo "==> [4/5] Build"
pnpm build

echo "==> [5/5] E2E & Visual Smoke Harness"
pnpm test:e2e

echo "ALL FACTORY HARNESSES PASSED"
