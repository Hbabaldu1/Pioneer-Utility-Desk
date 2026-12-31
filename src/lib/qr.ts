export const MAX_QR_TEXT_LENGTH = 2_000;
export const DEFAULT_QR_SIZE = 320;
export const MIN_QR_SIZE = 128;
export const MAX_QR_SIZE = 1_024;

export function validateQrText(value: string): string | null {
  const normalized = value.trim();
  if (!normalized) return "Enter text or a URL to generate a QR code.";
  if (normalized.length > MAX_QR_TEXT_LENGTH) {
    return `Input must be ${MAX_QR_TEXT_LENGTH.toLocaleString()} characters or fewer.`;
  }
  return null;
}

export function parseQrSize(value: string | null): number {
  if (!value) return DEFAULT_QR_SIZE;
  const parsed = Number(value);
  if (!Number.isInteger(parsed)) return DEFAULT_QR_SIZE;
  return Math.min(MAX_QR_SIZE, Math.max(MIN_QR_SIZE, parsed));
}
