# Phase 4 — Image to PDF

## Delivered
- Browser-based JPG and PNG to PDF conversion.
- Multiple images become ordered PDF pages in one document.
- Page dimensions preserve each image's aspect ratio and are bounded for PDF compatibility.
- Preview selected images and download the generated PDF.
- No image upload endpoint, server-side file storage, or database persistence.

## Input controls
- JPG and PNG only.
- Maximum 20 images per conversion.
- Maximum 10 MB per image.
- Maximum 50 MB total input.
- Empty files and unsupported formats are rejected.
- Image page dimensions are scaled down when necessary to stay within 14,400 PDF points.

## Privacy and security
Conversion uses the browser's File API and pdf-lib. Image bytes are read locally and embedded in a PDF in the browser; they are not sent to Pioneer Utility Desk servers. Preview and download object URLs are revoked when replaced or when the component unmounts.

## Verification
Unit tests cover file validation and PDF page-dimension bounds. GitHub Actions remains the authoritative execution environment for lint, typecheck, and tests. No local test run is claimed.

## Follow-on
- Resolve existing Phase 3 CI lint failure.
- Add browser-level tests for file selection, conversion, and download.
- Continue with PDF merge and split after the image workflow is verified.
