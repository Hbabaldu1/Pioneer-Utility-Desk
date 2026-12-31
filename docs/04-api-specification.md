# API Specification

**Status:** Proposed REST contract. Final schemas and limits will be versioned during implementation.

Base path: /api/v1

## Conventions
JSON metadata, multipart or signed uploads, opaque IDs, UTC timestamps, standard safe error responses, idempotency keys for mutations, and server-side authorization, quotas, and rate limits.

## Endpoints
- GET /tools — enabled tools, formats, and public limits.
- POST /jobs — create a job with tool, options, and file metadata.
- POST /jobs/{jobId}/upload — upload input if signed upload is not used.
- GET /jobs/{jobId} — status and safe metadata.
- GET /jobs/{jobId}/download — issue short-lived authorized download URL.
- DELETE /jobs/{jobId} — request cancellation/deletion where supported.
- POST /documents/invoices — validate invoice fields and generate PDF.
- POST /documents/receipts — validate receipt fields and generate PDF.
- POST /qr — generate QR image from validated text or URL.
- POST /ocr — create OCR job.
- POST /identity/pi/verify — verify identity using current supported official integration.
- POST /payments/pi — create a payment intent for a defined product.
- POST /payments/pi/{paymentId}/approve — approval step if required by current provider flow.
- POST /payments/pi/{paymentId}/complete — server-side completion/verification if required.
- GET /entitlements/me — return active entitlements.

Pi routes above are internal application routes, not claims about official Pi API endpoint names. Final implementation must follow current official Pi requirements.

## Example job request
~~~json
{
  "tool": "pdf-merge",
  "options": {},
  "files": [
    {"name": "part-a.pdf", "size": 120000, "mimeType": "application/pdf"},
    {"name": "part-b.pdf", "size": 90000, "mimeType": "application/pdf"}
  ]
}
~~~

## Example response
~~~json
{"jobId":"opaque-job-id","status":"created","expiresAt":"2026-12-31T12:00:00Z"}
~~~

## Job state machine
created -> uploaded -> queued -> processing -> succeeded  
processing -> failed  
succeeded -> expired  
created/uploaded/queued -> cancelled

Only valid transitions are accepted. Workers must prevent duplicate completion.

## Security
Authorize every job operation; inspect actual file content; allowlist options; prevent path traversal and arbitrary URL fetching; hide object keys and secrets; return safe errors only.

## Versioning
Breaking changes require a new API version or documented migration. Tool limits and supported formats are discoverable through GET /tools.
