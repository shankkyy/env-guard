import type { EnvRule, EnvSchema } from "./types/config";

export function defineSchema(schema: EnvSchema): EnvSchema {
  return schema;
}

export function defineRule(rule: EnvRule): EnvRule {
  return rule;
}
