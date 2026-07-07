import { validate } from "./validator";
import { formatErrors, formatSuccess } from "./reporter";
import { readFromProcess } from "./parsers/process";
import { readFromDotenv } from "./parsers/dotenv";
import { EnvGuardError } from "./types/errors";
import type { GuardOptions, ValidationResult } from "./types/config";

export function guardEnv(options: GuardOptions): ValidationResult {
  const env =
    options.source === "dotenv"
      ? readFromDotenv(options.dotenvPath)
      : readFromProcess();

  const result = validate(env, options.schema);
  const mode = options.onError ?? "throw";

  if (!result.valid) {
    const message = formatErrors(result.errors);

    if (mode === "throw") {
      throw new EnvGuardError(message, result.errors);
    }
    if (mode === "warn") {
      console.warn(message);
    }
    if (options.exitOnError) {
      process.exit(1);
    }
  } else {
    if (process.env.NODE_ENV === "development") {
      console.log(formatSuccess(Object.keys(options.schema).length));
    }
  }

  return result;
}

export { validate }                   from "./validator";
export { defineSchema, defineRule }   from "./schema";
export { formatErrors }               from "./reporter";
export { EnvGuardError }              from "./types/errors";
export type {
  EnvRule,
  EnvSchema,
  EnvType,
  GuardOptions,
  ValidationResult,
  ValidationError,
} from "./types/config";
