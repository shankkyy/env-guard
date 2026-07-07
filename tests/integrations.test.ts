import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { guardEnv } from "../src/index";

describe("guardEnv()", () => {
  const original = { ...process.env };

  beforeEach(() => {
    process.env = { ...original };
  });

  afterEach(() => {
    process.env = original;
  });

  it("returns parsed result when valid", () => {
    process.env.PORT = "3000";
    const result = guardEnv({
      schema: { PORT: { type: "number" } },
      onError: "silent",
    });
    expect(result.valid).toBe(true);
    expect(result.parsed.PORT).toBe(3000);
  });

  it("throws EnvGuardError when invalid and onError is throw", () => {
    delete process.env.DATABASE_URL;
    expect(() =>
      guardEnv({
        schema: { DATABASE_URL: { required: true } },
        onError: "throw",
      })
    ).toThrow("env-guard: environment validation failed");
  });

  it("returns invalid result silently when onError is silent", () => {
    delete process.env.DATABASE_URL;
    const result = guardEnv({
      schema: { DATABASE_URL: { required: true } },
      onError: "silent",
    });
    expect(result.valid).toBe(false);
    expect(result.errors[0].key).toBe("DATABASE_URL");
  });
});
