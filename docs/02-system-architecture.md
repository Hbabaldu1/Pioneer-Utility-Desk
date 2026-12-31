# System Architecture

**Status:** Proposed; validate during implementation.

## Overview
Browser/mobile web client -> Next.js UI and API -> application modules -> PostgreSQL, queue, private object storage, isolated processing workers, and an optional Pi platform adapter.

## Proposed technology
- Next.js App Router, React, TypeScript.
- Tailwind CSS and accessible component primitives.
- Next.js route handlers for application APIs.
- PostgreSQL with Prisma.
- Managed queue or Redis-backed queue when asynchronous workloads justify it.
- Private object storage with lifecycle deletion.
- Isolated worker container for PDF, image, and OCR processing.
- Vitest and Playwright.
- Managed Next.js hosting plus separately deployable worker; verify platform limits before selection.

## Modules
- Identity: sessions and verified provider identity.
- Catalog: tool metadata, supported formats, and limits.
- Jobs: lifecycle, cancellation, expiry.
- Processing: tool adapters and worker orchestration.
- Files: validation, private storage, signed downloads, deletion.
- Billing: payment intents, verification, ledger.
- Entitlements: quotas and premium permissions.
- Documents: invoice and receipt rendering.
- Observability: metrics and redacted diagnostics.

## Processing lifecycle
1. Client requests a job and submits input.
2. Server validates limits, metadata, file signature, and options.
3. Server creates a job and queues work.
4. Isolated worker processes input under resource limits.
5. Worker stores output privately and updates job state.
6. User receives status and a short-lived download URL.
7. Cleanup removes expired objects and metadata according to policy.

Synchronous processing is acceptable only for small tasks within known request and memory limits.

## Pi integration boundary
Keep identity, payment creation, approval, completion verification, reconciliation, and entitlement granting behind a provider adapter. Use current official Pi documentation. Never trust a browser redirect or client-submitted status as proof of settlement. Payment features must be independently disableable.

## Deployment topology
Web/API service, worker service, managed PostgreSQL, private object storage, queue/cache if required, centralized logs, metrics, and alerts. Secrets belong in a secret manager.

## Reliability
Use stateless API instances, bounded concurrency, quotas, retries with backoff, dead-letter handling, idempotent state transitions, and abuse controls.

## Decisions to validate
Hosting/worker runtime, storage region, queue, OCR engine and language coverage, PDF library licensing, Pi production eligibility, and initial file/page/time limits.
