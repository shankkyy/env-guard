import { guardEnv } from "../index";
import type { GuardOptions } from "../types/config";

export function withEnvGuard(options: GuardOptions) {
  return function (nextConfig: Record<string, unknown> = {}) {
    guardEnv({ ...options, onError: "throw" });
    return nextConfig;
  };
}
