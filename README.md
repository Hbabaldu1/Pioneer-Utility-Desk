# Pioneer Utility Desk

A Pi-powered digital utility platform for everyday document and productivity tasks.

## Phase 1 foundation
- [Product requirements](docs/01-product-requirements.md)
- [System architecture](docs/02-system-architecture.md)
- [Data model](docs/03-data-model.md)
- [API specification](docs/04-api-specification.md)
- [Security and privacy](docs/05-security-privacy.md)
- [Roadmap](docs/06-roadmap.md)
- [Technology decision](docs/adr/0001-technology-stack.md)

## MVP
PDF merge, split and compression; image-to-PDF; OCR/text extraction; invoice and receipt generation; QR code generation.

## Proposed stack
Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL, Prisma, and isolated document-processing workers. Pi identity and payments remain behind an adapter until current official requirements are verified.

## Product principles
1. Deliver useful tools before adding complexity.
2. Keep core access independent of Pi.
3. Verify payments server-side.
4. Process files privately and delete them on a defined schedule.
5. Design for mobile and low bandwidth.
6. Validate demand and unit economics before scaling.

This repository currently contains Phase 1 planning documents, not a production application or certified security implementation.
