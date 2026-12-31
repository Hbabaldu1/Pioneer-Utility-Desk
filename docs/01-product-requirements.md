# Product Requirements Document

**Product:** Pioneer Utility Desk (PUD)  
**Status:** Phase 1 baseline; subject to validation.

## Vision
A dependable, mobile-friendly workspace for routine digital utility tasks, with optional Pi-denominated premium access where current platform policies and technical capabilities permit.

## Problem
Users need everyday document operations but face fragmented tools, confusing interfaces, intrusive advertising, unclear file retention, or payment friction. PUD consolidates a focused set of tasks.

## Target users
- Students and job seekers: combine, split, compress, and convert documents.
- Small businesses and freelancers: create invoices and receipts.
- General users: convert images, extract text, and create QR codes.
- Pi ecosystem users: optionally access premium features through supported Pi payments.

## MVP scope
1. PDF merge.
2. PDF split by page range or individual pages.
3. PDF compression with clear quality expectations.
4. Image-to-PDF conversion.
5. OCR and text extraction for supported inputs.
6. Invoice and receipt generation from entered fields.
7. QR code generation for text and URLs.
8. Job status, downloads, and expiry messaging.
9. Optional identity and premium entitlement, after Pi integration validation.

## Deferred
Full office editing, permanent cloud drive, accounting suite, native mobile apps, template marketplace, guaranteed handwriting OCR, wallet custody, token exchange, and trading.

## Functional requirements
- FR-01: Users can select a tool through a simple interface.
- FR-02: Validate file type, size, and content signature where feasible.
- FR-03: Show clear success and actionable failure states.
- FR-04: Provide short-lived, access-controlled downloads.
- FR-05: Delete temporary files according to published retention policy.
- FR-06: Validate invoice/receipt fields and generate printable PDFs.
- FR-07: Support QR generation for plain text and HTTPS URLs.
- FR-08: Enforce premium entitlements on the server.
- FR-09: Make payment operations idempotent and reconcile provider state.
- FR-10: Disclose supported formats and limits before upload.

## Non-functional requirements
Mobile-first responsive UI, accessibility, bounded processing, rate limits, minimal data collection, redacted logs, graceful failure, automated tests, and maintainable modular code.

## Monetisation hypothesis
Freemium: a reasonable free allowance; premium limits, batch processing, or advanced features may be paid. Pi is an optional payment rail, not proof of demand. Final prices require cost and willingness-to-pay validation. Do not assume ecosystem listing guarantees customers.

## Success metrics
Tool completion rate, processing latency, 30-day repeat usage, conversion, paid retention, cost per successful job, upload abandonment, abuse rate, and contribution margin.

## Risks and assumptions
Pi requirements can change; OCR quality varies; file processing creates security exposure; customer demand is unproven; legal obligations vary by market.

## Phase 1 acceptance
Scope, journeys, architecture, data boundaries, API contracts, security controls, and roadmap documented. Open decisions must be explicitly reviewed before implementation.
