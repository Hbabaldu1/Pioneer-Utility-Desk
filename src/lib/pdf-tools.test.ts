import { describe, expect, it } from "vitest";
import { parsePageRanges, validatePdfFiles } from "./pdf-tools";

function pdf(name: string, size = 100): File {
  return new File([new Uint8Array(size)], name, { type: "application/pdf" });
}

describe("validatePdfFiles", () => {
  it("requires at least two files for merge", () => {
    expect(validatePdfFiles([pdf("one.pdf")], "merge").valid).toBe(false);
    expect(validatePdfFiles([pdf("one.pdf"), pdf("two.pdf")], "merge")).toEqual({ valid: true });
  });

  it("requires exactly one file for page extraction", () => {
    expect(validatePdfFiles([pdf("one.pdf")], "split")).toEqual({ valid: true });
    expect(validatePdfFiles([pdf("one.pdf"), pdf("two.pdf")], "split").valid).toBe(false);
  });

  it("rejects unsupported formats and excessive file sizes", () => {
    expect(validatePdfFiles([new File(["x"], "image.png", { type: "image/png" }), pdf("two.pdf")], "merge").valid).toBe(false);
    expect(validatePdfFiles([pdf("large.pdf", 20 * 1024 * 1024 + 1)], "split").valid).toBe(false);
  });
});

describe("parsePageRanges", () => {
  it("expands and orders page ranges into zero-based indexes", () => {
    expect(parsePageRanges("1-3, 5, 7-8", 8)).toEqual([0, 1, 2, 4, 6, 7]);
  });

  it("rejects empty, malformed, reversed, duplicate, and out-of-range selections", () => {
    expect(() => parsePageRanges("", 5)).toThrow();
    expect(() => parsePageRanges("1-x", 5)).toThrow();
    expect(() => parsePageRanges("4-2", 5)).toThrow();
    expect(() => parsePageRanges("2, 2", 5)).toThrow();
    expect(() => parsePageRanges("1-6", 5)).toThrow();
  });
});
