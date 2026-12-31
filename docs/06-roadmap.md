# Development Roadmap

## Phase 1 — Product and architecture foundation
- [x] Product vision and MVP boundaries.
- [x] System architecture.
- [x] Logical data model.
- [x] API contracts.
- [x] Security and privacy baseline.
- [x] Delivery roadmap.
- [ ] Review open decisions.

## Phase 2 — Engineering foundation
- Initialize Next.js and TypeScript.
- Configure linting, formatting, Vitest, and end-to-end tests.
- Add Prisma and PostgreSQL migrations.
- Implement environment validation, health checks, structured logging, and error handling.
- Establish CI and preview deployment.
- Build responsive application shell.

**Exit criteria:** reproducible local setup, passing CI, database connectivity, health endpoint, and preview deployment.

## Phase 3 — Core utility MVP
Recommended order:
1. QR generation.
2. Image-to-PDF.
3. PDF merge and split.
4. Invoice/receipt PDF generation.
5. PDF compression after library and resource testing.
6. OCR/text extraction after language and engine validation.

Build job lifecycle, private storage, expiry, cleanup, and quota controls alongside tools.

**Exit criteria:** automated tests pass for supported flows and documented limits.

## Phase 4 — Identity and Pi payments
Verify current official Pi developer requirements and production eligibility. Implement identity adapter, server-verified payment lifecycle, idempotent reconciliation, entitlement checks, audit records, and sandbox tests. Keep payment feature-flagged until approved.

**Exit criteria:** verified end-to-end payment flow with no client-trust dependency.

## Phase 5 — Beta and launch readiness
Closed beta, real-user metrics, accessibility/mobile/low-bandwidth testing, privacy/legal review, support process, load and recovery tests, backup restoration, and deletion verification.

## Phase 6 — Growth and optimisation
Add tools based on usage evidence, test paid tiers, improve SEO, build referral/partner channels, and monitor unit economics.

## Immediate next actions
1. Confirm repository visibility; keep secrets and user data out of source control.
2. Review Phase 1 and resolve open decisions.
3. Start Phase 2 scaffolding and CI.
4. Verify Pi integration using current official documentation before implementing payments.
