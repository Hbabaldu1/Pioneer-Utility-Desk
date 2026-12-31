# Phase 5 — PDF Merge and Page Extraction

## Delivered
- Merge 2–10 PDF files into one document while preserving the user's selected file order.
- Extract individual pages or ranges (for example, `1-3, 5, 8-10`) into a new PDF.
- Validate page ranges, reject malformed or duplicate selections, and enforce operation limits.
- Add a responsive tool page at `/tools/pdf-tools` and link it from the homepage.
- Add unit tests for file validation and page-range parsing.

## Limits
- Maximum 10 input files for merge.
- Maximum 20 MB per file and 50 MB combined.
- Maximum 200 total pages per operation.
- Only PDF files are accepted. Encrypted, damaged, or unsupported PDFs may fail to load.

## Privacy
All PDF bytes are read and processed in the browser with pdf-lib. No PDF upload endpoint or persistent file storage is introduced. Output is created as a local browser Blob and downloaded by the user.

## Verification
GitHub Actions is configured to run dependency installation, Prisma generation, ESLint, TypeScript typechecking, and Vitest for pushes to Phase 5 branches and pull requests targeting Phase 4 branches. No local execution is claimed; CI results must be checked before merging.

## Scope note
“Split” in this phase means extracting selected pages or ranges into one separate PDF. Exporting every page as a separate file and ZIP packaging are deferred.
