# Security and Privacy Baseline

**Status:** Required engineering controls; not a security certification or legal opinion.

## Data minimisation
- Retain uploads only as long as needed to process and provide the short-lived download.
- Publish exact retention periods before launch.
- Never log file contents, OCR text, invoice details, access tokens, or payment secrets.
- Never request or store Pi wallet passphrases/private keys.

## Upload and processing
- Enforce byte, page, dimension, and processing-time limits.
- Inspect file signatures; MIME and extension alone are insufficient.
- Reject malformed, unsupported, or suspicious files.
- Run parsers and OCR in isolated, non-privileged workers with resource limits and no unnecessary network access.
- Treat all uploads as untrusted; scan where practical.
- Use generated object names, not user-supplied paths.
- Defend against decompression bombs, parser exploits, and concurrency abuse.

## Storage and access
Private buckets, short-lived signed URLs, encryption in transit and at rest, least-privilege identities, separate environments, and automated deletion with cleanup monitoring.

## Application security
Secure HTTP-only same-site sessions, CSRF protection where applicable, CSP and secure headers, validation at trust boundaries, quotas, rate limiting, dependency/secret scanning, regular updates, MFA for admins, and audit trails.

## Pi payment security
Follow current official Pi documentation and policies. Verify identity and payment server-side. Bind payment to user, product, amount, and unique transaction ID. Make operations idempotent. Reconcile provider state before granting entitlements. Maintain auditable transitions and a refund/dispute process. Never accept screenshots or client claims as settlement proof.

## Privacy and user rights
Publish a privacy notice describing data, purposes, processors, retention, cross-border processing, user requests, and contact route. Implement deletion requests and account for backups. Obtain legal review for applicable Nigerian and target-market privacy, consumer, tax, and payment obligations.

## Incident readiness
Define ownership and escalation; log security events without sensitive payloads; prepare credential rotation, containment, notification, and recovery; test database restoration; monitor deletion failures, upload abuse, payment mismatches, and worker exhaustion.

## Launch blockers
Do not launch public document processing or payments until isolation, expiry, authorization, rate limits, payment verification, monitoring, and privacy disclosures are tested.
