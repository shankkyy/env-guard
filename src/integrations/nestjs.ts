import { guardEnv } from "../index";
import type { GuardOptions } from "../types/config";

export function validateEnv(options: GuardOptions) {
  return guardEnv({ ...options, onError: "throw", exitOnError: true });
}
