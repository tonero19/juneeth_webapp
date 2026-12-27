# Product Requirements Document (PRD) — Juneeth Consulting

## 1. Vision & Scope
Reproduce the **Juneeth Consulting** web application (`https://juneethconsulting.de/`) as a modern, maintainable, multi-platform codebase supporting:
- **Web (`apps/web`)**: SEO-ready, responsive Next.js application with full parity to the live site.
- **Mobile (`apps/mobile`)**: Cross-platform iOS/Android Expo app sharing domain logic, course catalog, promo codes, and design tokens.

## 2. Core User Personas
1. **Individual Professionals**: Looking for live virtual SAFe® certification courses, placement assessments, free webinars, playbooks, and early-bird discounts.
2. **Enterprise / Organisations**: Looking for corporate Agile transformation consulting, team training, and discovery consultations.

## 3. Functional Pillars
1. **Marketing & Conversion Pages**: Landing (`/`), Enterprise (`/corporate`), About (`/about-juneethconsulting`, `/our-mission-values`, `/about-the-trainers`), Reviews (`/course-reviews`), Careers (`/careers`), Blog (`/blog/agile-transformation`).
2. **Course & Resource Catalog**: Catalog (`/courses`, `/collection/safe-certification-courses`), 11 individual course/resource detail pages (`/b/<id>`), expandable session dates, and promo code copy/application (`EARLYBIRD150`, etc.).
3. **Interactive Widgets**:
   - Simulated live Agile metrics dashboard (`/` and `/corporate`)
   - Interactive particle canvas ("The Transformation · Chaos") on course detail pages
   - Live product search modal and slide-out cart drawer
   - Multi-field enquiry forms (`/contact`, `/frequently-asked-questions`) and newsletter signup
   - FAQ accordions (15 questions across 3 categories) and trainer/role tabs
   - Cookie consent banner
4. **External Integrations**:
   - Cal.eu booking links, Youform placement quiz, Tawk.to live chat, WhatsApp link, Payhip/Stripe checkout handoff.
5. **Legal & Compliance (DE/EU)**:
   - Datenschutzerklärung, Impressum, Widerrufsbelehrung, AGB, Refund Policy.
