# Juneeth Consulting Web & Mobile — Software Factory

A structured, harness-driven monorepo for reproducing [juneethconsulting.de](https://juneethconsulting.de/) with **Next.js (Web)** and **Expo / React Native (Mobile)** sharing domain logic and design tokens.

## Quick Start

> **Prerequisites:** Node.js 20+ and `pnpm` 9+ (`corepack enable pnpm`).

```bash
pnpm install
pnpm factory:verify
```

## Factory Structure

| Layer | Path | Purpose |
| --- | --- | --- |
| **Specs** | [`factory/specs/`](factory/specs/) | PRD, architecture, route inventory, design tokens, traceability |
| **Agent Roles** | [`factory/agents/`](factory/agents/) | Architect, Builder, Verifier, and Reviewer harnesses |
| **Harnesses** | [`factory/harnesses/`](factory/harnesses/) | Single-command verification scripts & visual audit config |
| **Templates** | [`factory/templates/`](factory/templates/) | Feature slice spec & PR Definition of Done |
| **Shared Tokens** | [`packages/tokens/`](packages/tokens/) | Brand palette, typography, spacing |
| **Shared Core** | [`packages/core/`](packages/core/) | Domain models, course catalog, promo logic, route registry |
| **Web App** | [`apps/web/`](apps/web/) | Next.js App Router + Tailwind CSS + Playwright |
| **Mobile App** | [`apps/mobile/`](apps/mobile/) | Expo React Native TypeScript app |

## Enquiry Email Delivery

`/contact` enquiries are emailed to the Juneeth Consulting inbox via SMTP.
Copy `apps/web/.env.example` to `apps/web/.env.local` and fill in the inbox
and SMTP values — see [docs/email-delivery.md](docs/email-delivery.md) for
setup, local testing, production configuration, and troubleshooting.
