import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import { readFromDotenv } from "../src/parsers/dotenv";

let tmpDir: string;

function writeEnv(contents: string): string {
  const filePath = path.join(tmpDir, ".env");
  fs.writeFileSync(filePath, contents, "utf-8");
  return filePath;
}

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "env-guard-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe("readFromDotenv()", () => {
  it("returns process.env when the file does not exist", () => {
    const missing = path.join(tmpDir, "does-not-exist.env");
    const result = readFromDotenv(missing);
    expect(result).toBe(process.env as Record<string, string | undefined>);
  });

  it("parses simple key=value pairs", () => {
    const key = `DOTENV_TEST_SIMPLE_${process.pid}`;
    const filePath = writeEnv(`${key}=hello`);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe("hello");
  });

  it("skips blank lines and comments", () => {
    const key = `DOTENV_TEST_COMMENT_${process.pid}`;
    const filePath = writeEnv(`\n# this is a comment\n\n${key}=value\n`);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe("value");
  });

  it("skips lines without an equals sign", () => {
    const key = `DOTENV_TEST_NOEQ_${process.pid}`;
    const filePath = writeEnv(`NOT_A_PAIR\n${key}=ok`);
    const result = readFromDotenv(filePath);
    expect(result["NOT_A_PAIR"]).toBeUndefined();
    expect(result[key]).toBe("ok");
  });

  it("strips surrounding double quotes from values", () => {
    const key = `DOTENV_TEST_DQUOTE_${process.pid}`;
    const filePath = writeEnv(`${key}="quoted value"`);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe("quoted value");
  });

  it("strips surrounding single quotes from values", () => {
    const key = `DOTENV_TEST_SQUOTE_${process.pid}`;
    const filePath = writeEnv(`${key}='quoted value'`);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe("quoted value");
  });

  it("preserves values with only one surrounding quote", () => {
    const key = `DOTENV_TEST_ONEQUOTE_${process.pid}`;
    const filePath = writeEnv(`${key}="unbalanced`);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe('"unbalanced');
  });

  it("keeps values that contain equals signs after the first", () => {
    const key = `DOTENV_TEST_EQVALUE_${process.pid}`;
    const filePath = writeEnv(`${key}=a=b=c`);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe("a=b=c");
  });

  it("trims whitespace around keys and values", () => {
    const key = `DOTENV_TEST_TRIM_${process.pid}`;
    const filePath = writeEnv(`  ${key}  =  spaced  `);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe("spaced");
  });

  it("lets process.env override values parsed from the file", () => {
    const key = `DOTENV_TEST_OVERRIDE_${process.pid}`;
    process.env[key] = "from-process";
    try {
      const filePath = writeEnv(`${key}=from-file`);
      const result = readFromDotenv(filePath);
      expect(result[key]).toBe("from-process");
    } finally {
      delete process.env[key];
    }
  });

  it("includes both file values and process.env values", () => {
    const key = `DOTENV_TEST_MERGE_${process.pid}`;
    const filePath = writeEnv(`${key}=from-file`);
    const result = readFromDotenv(filePath);
    expect(result[key]).toBe("from-file");
    expect(result["PATH"]).toBe(process.env["PATH"]);
  });
});
