import { describe, it, expect } from "vitest";
import { validate } from "../src/validator";

describe("validate()", () => {
  it("passes when all required vars are present", () => {
    const result = validate(
      { PORT: "3000", NODE_ENV: "production" },
      { PORT: { type: "number" }, NODE_ENV: { required: true } }
    );
    expect(result.valid).toBe(true);
    expect(result.parsed.PORT).toBe(3000);
  });

  it("fails when a required var is missing", () => {
    const result = validate({}, { DATABASE_URL: { required: true } });
    expect(result.valid).toBe(false);
    expect(result.errors[0].key).toBe("DATABASE_URL");
  });

  it("uses default value when var is absent", () => {
    const result = validate({}, { LOG_LEVEL: { default: "info" } });
    expect(result.parsed.LOG_LEVEL).toBe("info");
  });

  it("rejects invalid enum value", () => {
    const result = validate(
      { NODE_ENV: "staging" },
      { NODE_ENV: { allowedValues: ["development", "production"] } }
    );
    expect(result.valid).toBe(false);
  });

  it("accepts valid enum value", () => {
    const result = validate(
      { NODE_ENV: "production" },
      { NODE_ENV: { allowedValues: ["development", "production"] } }
    );
    expect(result.valid).toBe(true);
  });

  it("rejects non-numeric string for number type", () => {
    const result = validate({ PORT: "abc" }, { PORT: { type: "number" } });
    expect(result.valid).toBe(false);
  });

  it("coerces valid number string", () => {
    const result = validate({ PORT: "8080" }, { PORT: { type: "number" } });
    expect(result.valid).toBe(true);
    expect(result.parsed.PORT).toBe(8080);
  });

  it("coerces boolean true", () => {
    const result = validate({ DEBUG: "true" }, { DEBUG: { type: "boolean" } });
    expect(result.parsed.DEBUG).toBe(true);
  });

  it("coerces boolean false", () => {
    const result = validate({ DEBUG: "0" }, { DEBUG: { type: "boolean" } });
    expect(result.parsed.DEBUG).toBe(false);
  });

  it("rejects invalid boolean", () => {
    const result = validate({ DEBUG: "yes" }, { DEBUG: { type: "boolean" } });
    expect(result.valid).toBe(false);
  });

  it("accepts valid URL", () => {
    const result = validate(
      { API_URL: "https://api.example.com" },
      { API_URL: { type: "url" } }
    );
    expect(result.valid).toBe(true);
  });

  it("rejects invalid URL", () => {
    const result = validate(
      { API_URL: "not-a-url" },
      { API_URL: { type: "url" } }
    );
    expect(result.valid).toBe(false);
  });

  it("accepts valid email", () => {
    const result = validate(
      { ADMIN_EMAIL: "admin@example.com" },
      { ADMIN_EMAIL: { type: "email" } }
    );
    expect(result.valid).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = validate(
      { ADMIN_EMAIL: "not-an-email" },
      { ADMIN_EMAIL: { type: "email" } }
    );
    expect(result.valid).toBe(false);
  });

  it("validates regex pattern", () => {
    const result = validate(
      { VERSION: "v1.2.3" },
      { VERSION: { regex: /^v\d+\.\d+\.\d+$/ } }
    );
    expect(result.valid).toBe(true);
  });

  it("rejects regex mismatch", () => {
    const result = validate(
      { VERSION: "1.2.3" },
      { VERSION: { regex: /^v\d+\.\d+\.\d+$/ } }
    );
    expect(result.valid).toBe(false);
  });

  it("collects multiple errors at once", () => {
    const result = validate({}, {
      DB_URL:    { required: true },
      API_KEY:   { required: true },
      PORT:      { required: true },
    });
    expect(result.errors).toHaveLength(3);
  });

  it("optional var without default is skipped cleanly", () => {
    const result = validate({}, { OPTIONAL_VAR: { required: false } });
    expect(result.valid).toBe(true);
    expect(result.parsed.OPTIONAL_VAR).toBeUndefined();
  });
});
