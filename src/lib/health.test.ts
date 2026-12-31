import { describe, expect, it } from "vitest";
import { getHealthStatus } from "./health";

describe("getHealthStatus", () => {
  it("reports ok when the database is reachable", () => {
    expect(getHealthStatus(true)).toBe("ok");
  });

  it("reports error when the database is unreachable", () => {
    expect(getHealthStatus(false)).toBe("error");
  });
});
