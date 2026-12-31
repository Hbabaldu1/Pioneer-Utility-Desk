# Phase 3 — Core Utility MVP

## Scope and delivery sequence
This phase delivers useful tools before identity or payments. Pi remains outside the critical path.

1. QR code generation (first vertical slice).
2. Image-to-PDF conversion.
3. PDF merge and split.
4. Invoice and receipt PDF generation.
5. PDF compression after resource and output-quality testing.
6. OCR/text extraction after language and engine validation.

## Delivered in this increment
- QR generator page at /tools/qr.
- GET /api/tools/qr returns a generated SVG or a downloadable SVG attachment.
- Input validation: non-empty text, 2,000-character limit, bounded image dimensions.
- No database, account, upload, or persistent file storage required for QR generation.
- Unit tests for input validation and size bounds.
- CI setup no longer attempts npm caching without a committed lockfile; phase-3 branch pushes are included.

## Security and privacy
- QR input is limited to 2,000 characters.
- SVG output is generated server-side by the QR library; input is not interpolated into SVG markup.
- Responses are marked private and non-cacheable.
- No QR input is written to the database or application storage.

## Remaining work
- Add package-lock.json through a real npm install and verify CI.
- Add browser-level tests and accessibility checks.
- Implement image-to-PDF and the remaining utility workflows.
- Define upload limits, temporary storage, expiry, cleanup, and isolated processing before accepting user files.
