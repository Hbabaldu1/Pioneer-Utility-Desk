import { describe, expect, it } from "vitest";
import { parseQrSize, validateQrText } from "./qr";

describe("QR input validation", () => {
  it("rejects blank input", () => {
    expect(validateQrText("   ")).toBeTruthy();
  });

  it("accepts trimmed text", () => {
    expect(validateQrText(" https://example.com ")).toBeNull();
  });

  it("rejects text above the configured limit", () => {
    expect(validateQrText("x".repeat(2_001))).toBeTruthy();
  });
});

describe("QR size parsing", () => {
  it("uses the default when omitted or invalid", () => {
    expect(parseQrSize(null)).toBe(320);
    expect(parseQrSize("large")).toBe(320);
  });

  it("clamps valid integers to safe bounds", () => {
    expect(parseQrSize("64")).toBe(128);
    expect(parseQrSize("2048")).toBe(1_024);
    expect(parseQrSize("512")).toBe(512);
  });
});
