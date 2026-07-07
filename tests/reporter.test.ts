import { describe, it, expect } from "vitest";
import { formatErrors, formatSuccess } from "../src/reporter";

describe("formatErrors()", () => {
  it("includes header line", () => {
    const msg = formatErrors([{ key: "PORT", message: "must be a number" }]);
    expect(msg).toContain("env-guard: environment validation failed");
  });

  it("includes each error key and message", () => {
    const msg = formatErrors([
      { key: "PORT", message: "must be a number" },
      { key: "DB_URL", message: "Missing required variable" },
    ]);
    expect(msg).toContain("PORT");
    expect(msg).toContain("DB_URL");
  });

  it("includes fix instruction", () => {
    const msg = formatErrors([{ key: "PORT", message: "must be a number" }]);
    expect(msg).toContain("Fix the above variables");
  });
});

describe("formatSuccess()", () => {
  it("reports count of validated vars", () => {
    const msg = formatSuccess(5);
    expect(msg).toContain("5");
    expect(msg).toContain("validated successfully");
  });
});
