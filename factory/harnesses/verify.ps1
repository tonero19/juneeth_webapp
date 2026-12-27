$ErrorActionPreference = "Stop"

Write-Host "==> [1/5] Typecheck" -ForegroundColor Cyan
pnpm typecheck

Write-Host "==> [2/5] Lint" -ForegroundColor Cyan
pnpm lint

Write-Host "==> [3/5] Unit Tests" -ForegroundColor Cyan
pnpm test

Write-Host "==> [4/5] Build" -ForegroundColor Cyan
pnpm build

Write-Host "==> [5/5] E2E & Visual Smoke Harness" -ForegroundColor Cyan
pnpm test:e2e

Write-Host "ALL FACTORY HARNESSES PASSED" -ForegroundColor Green
