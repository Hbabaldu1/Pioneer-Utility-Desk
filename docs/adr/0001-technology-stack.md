# ADR 0001 — Proposed Technology Stack

- Status: Proposed; approval pending.
- Date: 2026-12-31.

## Context
Pioneer Utility Desk needs a maintainable web application, structured APIs, relational data, automated testing, and isolated document processing. It should support incremental delivery without premature infrastructure cost.

## Decision
- Next.js App Router, React, TypeScript.
- Tailwind CSS.
- PostgreSQL with Prisma.
- Vitest and Playwright.
- Separate worker process/container for resource-intensive file processing.
- Private object storage with short-lived signed access and lifecycle deletion.
- Pi integration behind a provider adapter and feature flag.

## Rationale
This stack supports modular TypeScript development and separates request handling from resource-intensive processing. PostgreSQL fits users, jobs, payments, and entitlements.

## Consequences
Worker deployment and object storage add operational components. Hosting must support worker runtime and resource limits. PDF/OCR library licensing and security need review. Pi compatibility must be checked against current official documentation. This is a proposal, not a claim that providers or packages are final.

## Revisit when
Measured volume, processing costs, deployment constraints, Pi platform changes, or library limitations justify a different design.
