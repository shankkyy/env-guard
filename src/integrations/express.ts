import { guardEnv } from "../index";
import type { GuardOptions } from "../types/config";

export function envGuardMiddleware(options: GuardOptions) {
  let validated = false;
  return function (_req: unknown, _res: unknown, next: (err?: unknown) => void) {
    if (!validated) {
      try {
        guardEnv(options);
        validated = true;
      } catch (err) {
        return next(err);
      }
    }
    next();
  };
}
