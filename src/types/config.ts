export type EnvType = "string" | "number" | "boolean" | "url" | "email";

export interface EnvRule {
  type?: EnvType;
  required?: boolean;
  default?: string;
  allowedValues?: string[];
  regex?: RegExp;
  description?: string;
}

export type EnvSchema = Record<string, EnvRule>;

export interface GuardOptions {
  schema: EnvSchema;
  source?: "process" | "dotenv";
  dotenvPath?: string;
  onError?: "throw" | "warn" | "silent";
  exitOnError?: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  parsed: Record<string, unknown>;
}

export interface ValidationError {
  key: string;
  message: string;
}
