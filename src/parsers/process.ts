export function readFromProcess(): Record<string, string | undefined> {
  return process.env as Record<string, string | undefined>;
}
