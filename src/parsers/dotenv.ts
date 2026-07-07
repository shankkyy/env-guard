import fs from "fs";
import path from "path";

export function readFromDotenv(
  dotenvPath: string = path.resolve(process.cwd(), ".env")
): Record<string, string | undefined> {
  if (!fs.existsSync(dotenvPath)) {
    return process.env as Record<string, string | undefined>;
  }

  const content = fs.readFileSync(dotenvPath, "utf-8");
  const parsed: Record<string, string> = {};

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    parsed[key] = value;
  }

  return { ...parsed, ...process.env } as Record<string, string | undefined>;
}
