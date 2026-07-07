import { guardEnv } from "../index";
import type { GuardOptions } from "../types/config";

export function envGuardPlugin(options: GuardOptions) {
  return {
    name: "env-guard",
    buildStart() {
      guardEnv({ ...options, onError: "throw" });
    },
    configureServer() {
      guardEnv({ ...options, onError: "warn" });
    },
  };
}
