export const IMAGE_TO_PDF_LIMITS = {
  maxFiles: 20,
  maxFileBytes: 10 * 1024 * 1024,
  maxTotalBytes: 50 * 1024 * 1024,
  maxPixelsPerImage: 40_000_000,
  maxPageDimension: 14_400,
} as const;

export type ImageFileValidation =
  | { valid: true }
  | { valid: false; reason: string };

export function validateImageFiles(files: readonly File[]): ImageFileValidation {
  if (files.length === 0) {
    return { valid: false, reason: "Select at least one JPG or PNG image." };
  }
  if (files.length > IMAGE_TO_PDF_LIMITS.maxFiles) {
    return { valid: false, reason: `Select no more than ${IMAGE_TO_PDF_LIMITS.maxFiles} images.` };
  }

  let totalBytes = 0;
  for (const file of files) {
    if (file.type !== "image/jpeg" && file.type !== "image/png") {
      return { valid: false, reason: "Only JPG and PNG images are supported." };
    }
    if (file.size === 0 || file.size > IMAGE_TO_PDF_LIMITS.maxFileBytes) {
      return { valid: false, reason: "Each image must be smaller than 10 MB and must not be empty." };
    }
    totalBytes += file.size;
  }

  if (totalBytes > IMAGE_TO_PDF_LIMITS.maxTotalBytes) {
    return { valid: false, reason: "The combined image size must not exceed 50 MB." };
  }
  return { valid: true };
}

export function isWithinPixelLimit(width: number, height: number): boolean {
  return Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0 && width * height <= IMAGE_TO_PDF_LIMITS.maxPixelsPerImage;
}

export function fitPageToImage(width: number, height: number): {
  width: number;
  height: number;
} {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error("Image dimensions must be positive finite numbers.");
  }
  const scale = Math.min(
    1,
    IMAGE_TO_PDF_LIMITS.maxPageDimension / width,
    IMAGE_TO_PDF_LIMITS.maxPageDimension / height,
  );
  return { width: width * scale, height: height * scale };
}
