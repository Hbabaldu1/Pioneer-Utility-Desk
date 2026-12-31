import { describe, expect, it } from "vitest";
import { fitPageToImage, isWithinPixelLimit, validateImageFiles } from "./image-to-pdf";

function image(name: string, type: string, size: number): File {
  return new File(["x".repeat(size)], name, { type });
}

describe("validateImageFiles", () => {
  it("requires at least one image", () => {
    expect(validateImageFiles([])).toEqual({
      valid: false,
      reason: "Select at least one JPG or PNG image.",
    });
  });

  it("accepts JPG and PNG images", () => {
    expect(validateImageFiles([
      image("one.jpg", "image/jpeg", 100),
      image("two.png", "image/png", 200),
    ])).toEqual({ valid: true });
  });

  it("rejects unsupported formats", () => {
    expect(validateImageFiles([image("photo.gif", "image/gif", 100)]).valid).toBe(false);
  });

  it("rejects files larger than 10 MB", () => {
    expect(validateImageFiles([image("large.jpg", "image/jpeg", 10 * 1024 * 1024 + 1)]).valid).toBe(false);
  });

  it("rejects more than 20 images", () => {
    const files = Array.from({ length: 21 }, (_, i) => image(`${i}.jpg`, "image/jpeg", 10));
    expect(validateImageFiles(files).valid).toBe(false);
  });

  it("rejects images exceeding the decoded pixel limit", () => {
    expect(isWithinPixelLimit(8_000, 6_000)).toBe(false);
    expect(isWithinPixelLimit(4_000, 4_000)).toBe(true);
  });

  it("fits oversized dimensions within the PDF page limit", () => {
    expect(fitPageToImage(28_800, 14_400)).toEqual({ width: 14_400, height: 7_200 });
  });
});
