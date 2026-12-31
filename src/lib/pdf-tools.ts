export const PDF_TOOL_LIMITS = {
  maxFiles: 10,
  maxFileBytes: 20 * 1024 * 1024,
  maxTotalBytes: 50 * 1024 * 1024,
  maxPages: 200,
} as const;

export type PdfFileValidation =
  | { valid: true }
  | { valid: false; reason: string };

export function validatePdfFiles(files: readonly File[], mode: "merge" | "split"): PdfFileValidation {
  if (files.length === 0) return { valid: false, reason: "Select at least one PDF file." };
  if (mode === "split" && files.length !== 1) {
    return { valid: false, reason: "Select exactly one PDF to extract pages from." };
  }
  if (mode === "merge" && files.length < 2) {
    return { valid: false, reason: "Select at least two PDF files to merge." };
  }
  if (files.length > PDF_TOOL_LIMITS.maxFiles) {
    return { valid: false, reason: `Select no more than ${PDF_TOOL_LIMITS.maxFiles} PDF files.` };
  }

  let totalBytes = 0;
  for (const file of files) {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return { valid: false, reason: "Only PDF files are supported." };
    }
    if (file.size === 0 || file.size > PDF_TOOL_LIMITS.maxFileBytes) {
      return { valid: false, reason: "Each PDF must be non-empty and no larger than 20 MB." };
    }
    totalBytes += file.size;
  }
  if (totalBytes > PDF_TOOL_LIMITS.maxTotalBytes) {
    return { valid: false, reason: "The combined PDF size must not exceed 50 MB." };
  }
  return { valid: true };
}

/** Parse human page notation (for example, "1-3, 5, 8-10") into zero-based page indexes. */
export function parsePageRanges(input: string, pageCount: number): number[] {
  if (!Number.isInteger(pageCount) || pageCount < 1) {
    throw new Error("The PDF does not contain any pages.");
  }
  const value = input.trim();
  if (!value) throw new Error("Enter the page numbers or ranges to extract.");

  const selected = new Set<number>();
  for (const rawPart of value.split(",")) {
    const part = rawPart.trim();
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part);
    if (!match) throw new Error(`Invalid page range: "${part}". Use values such as 1-3, 5.`);
    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);
    if (start < 1 || end < start || end > pageCount) {
      throw new Error(`Page range "${part}" is outside this PDF's 1-${pageCount} page range.`);
    }
    for (let page = start; page <= end; page += 1) {
      if (selected.has(page)) throw new Error(`Page ${page} is selected more than once.`);
      selected.add(page);
    }
  }
  return [...selected].sort((a, b) => a - b).map((page) => page - 1);
}
