import type { EnvSchema, ValidationResult, ValidationError } from "./types/config";

export function validate(
  env: Record<string, string | undefined>,
  schema: EnvSchema
): ValidationResult {
  const errors: ValidationError[] = [];
  const parsed: Record<string, unknown> = {};

  for (const [key, rule] of Object.entries(schema)) {
    let value = env[key] ?? rule.default;

    if (rule.required !== false && value === undefined) {
      errors.push({ key, message: `Missing required variable "${key}"` });
      continue;
    }

    if (value === undefined) continue;

    if (rule.type === "number") {
      const n = Number(value);
      if (isNaN(n)) {
        errors.push({ key, message: `"${key}" must be a number, got "${value}"` });
      } else {
        parsed[key] = n;
      }
    } else if (rule.type === "boolean") {
      const lower = value.toLowerCase();
      if (!["true", "false", "1", "0"].includes(lower)) {
        errors.push({ key, message: `"${key}" must be true/false/1/0, got "${value}"` });
      } else {
        parsed[key] = ["true", "1"].includes(lower);
      }
    } else if (rule.type === "url") {
      try {
        new URL(value);
        parsed[key] = value;
      } catch {
        errors.push({ key, message: `"${key}" must be a valid URL, got "${value}"` });
      }
    } else if (rule.type === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errors.push({ key, message: `"${key}" must be a valid email, got "${value}"` });
      } else {
        parsed[key] = value;
      }
    } else {
      parsed[key] = value;
    }

    if (rule.allowedValues && !rule.allowedValues.includes(value)) {
      errors.push({
        key,
        message: `"${key}" must be one of [${rule.allowedValues.join(", ")}], got "${value}"`,
      });
    }

    if (rule.regex && !rule.regex.test(value)) {
      errors.push({ key, message: `"${key}" failed regex validation` });
    }
  }

  return { valid: errors.length === 0, errors, parsed };
}
