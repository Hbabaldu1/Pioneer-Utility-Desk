# Data Model

**Status:** Logical baseline; Prisma schema follows provider and retention decisions.

## Principles
Store only operationally necessary data. Keep document bytes out of PostgreSQL. Use opaque IDs and private object keys. Make expiry explicit. Never store Pi passphrases, private keys, or recovery phrases.

## Entities

### User
id, createdAt, updatedAt, status, optional locale.

### Identity
id, userId, provider, providerSubject, verifiedAt. Unique provider plus providerSubject.

### Tool
id, slug, name, enabled, freeLimitPolicy, premiumPolicy, configVersion.

### Job
id, optional userId, toolId, status, inputObjectKey, optional outputObjectKey, inputBytes, outputBytes, timestamps, expiresAt, safe errorCode, idempotencyKey.

Statuses: created, uploaded, queued, processing, succeeded, failed, expired, cancelled.

### Payment
id, userId, provider, providerPaymentId, amount, currency, productCode, status, timestamps, verifiedAt. Enforce provider transaction uniqueness where supported.

### Entitlement
id, userId, productCode, startsAt, expiresAt, sourcePaymentId, status. Prevent duplicate grants for a verified payment.

### UsageRecord
id, optional userId, toolId, jobId, units, createdAt.

## Relationships
A user has identities, jobs, payments, entitlements, and usage records. A tool has jobs and usage records. A payment may grant entitlements. A job references a tool and optionally a user.

## Indexes and constraints
Unique provider identity, unique provider payment ID, scoped unique idempotency key, jobs by user and creation time, jobs by status and expiry, entitlements by user/status/expiry.

## Retention
Temporary objects expire automatically after the published short retention window. Billing records are retained only as long as operational, tax, dispute, or legal requirements require. Exact periods need approval and privacy disclosure.

## Open decisions
Anonymous access by tool, retention duration, whether invoice content is discarded after generation, Pi pricing representation, and quota model.
