import type { ValidationError } from "./types/config";

export function formatErrors(errors: ValidationError[]): string {
  const lines = [
    "env-guard: environment validation failed",
    "",
    ...errors.map((e) => `  x  ${e.key}: ${e.message}`),
    "",
    "Fix the above variables before starting your app.",
  ];
  return lines.join("\n");
}

export function formatSuccess(count: number): string {
  return `env-guard: ${count} variable(s) validated successfully.`;
}
