# Phase 2 — Engineering Foundation

## Delivered scaffold
- Next.js App Router with TypeScript.
- Tailwind CSS v4 integration.
- Prisma schema and PostgreSQL datasource.
- Environment validation with Zod.
- Prisma client singleton.
- Database-backed health endpoint at GET /api/health.
- Vitest unit test for health status mapping.
- ESLint flat configuration and Prettier configuration.
- GitHub Actions quality workflow.
- Responsive product landing page shell.

## Important implementation boundaries
- Authentication provider is intentionally not wired yet; select and validate the identity approach before issuing sessions.
- Pi identity and payment integration are not implemented.
- File processing, queues, object storage, and upload endpoints are not implemented.
- No production database credentials or provider secrets are committed.
- No lockfile is included in this scaffold; generate and commit package-lock.json with npm install before deployment for reproducible builds.

## Local setup
1. Install Node.js 20.9+ and PostgreSQL.
2. Copy .env.example to .env and set DATABASE_URL.
3. Run npm install.
4. Run npx prisma generate.
5. Run npx prisma migrate dev --name init.
6. Run npm run dev.

## Verification
The CI workflow is configured to run lint, typecheck, Prisma client generation, and unit tests on pushes to main/phase-2 branches and pull requests. These checks must pass in GitHub Actions before merging. They have not been run locally by the authoring integration.
