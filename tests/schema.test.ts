import { describe, it, expect } from "vitest";
import { defineSchema, defineRule } from "../src/schema";

describe("defineSchema()", () => {
  it("returns schema unchanged", () => {
    const schema = defineSchema({ PORT: { type: "number" } });
    expect(schema).toEqual({ PORT: { type: "number" } });
  });
});

describe("defineRule()", () => {
  it("returns rule unchanged", () => {
    const rule = defineRule({ type: "string", required: true });
    expect(rule).toEqual({ type: "string", required: true });
  });
});
