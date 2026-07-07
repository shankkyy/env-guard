# env-guard

> Validate your environment variables at startup — before your app runs broken in production.

## Install

```bash
npm install env-guard
```

## Usage

```ts
import { guardEnv } from "env-guard";

guardEnv({
  schema: {
    PORT:             { type: "number",  default: "3000" },
    DATABASE_URL:     { type: "url",     required: true  },
    STRIPE_SECRET_KEY:{ type: "string",  required: true  },
    NODE_ENV:         { allowedValues: ["development", "production", "test"] },
    LOG_LEVEL:        { default: "info" },
  },
  onError: "throw",
});
```

If validation fails, your app stops immediately with a clear error:

```
env-guard: environment validation failed

  x  DATABASE_URL: Missing required variable "DATABASE_URL"
  x  PORT: "PORT" must be a number, got "abc"

Fix the above variables before starting your app.
```

## Schema options

| Option         | Type                              | Description                          |
|----------------|-----------------------------------|--------------------------------------|
| `type`         | string, number, boolean, url, email | Type to validate and coerce to      |
| `required`     | boolean (default: true)           | Whether the variable must be present |
| `default`      | string                            | Fallback value if not set            |
| `allowedValues`| string[]                          | Restrict to a list of values         |
| `regex`        | RegExp                            | Custom pattern validation            |
| `description`  | string                            | Documents what the variable is for   |

## guardEnv options

| Option        | Type                        | Description                          |
|---------------|-----------------------------|--------------------------------------|
| `schema`      | EnvSchema                   | Variable definitions (required)      |
| `source`      | "process" or "dotenv"       | Where to read vars from              |
| `dotenvPath`  | string                      | Path to .env file                    |
| `onError`     | "throw", "warn", "silent"   | What to do on failure                |
| `exitOnError` | boolean                     | Call process.exit(1) on failure      |

## Framework integrations

### Express
```ts
import { envGuardMiddleware } from "env-guard/integrations/express";
app.use(envGuardMiddleware({ schema: { ... } }));
```

### Next.js
```ts
const { withEnvGuard } = require("env-guard/integrations/nextjs");
module.exports = withEnvGuard({ schema: { ... } })({ ...nextConfig });
```

### Vite
```ts
import { envGuardPlugin } from "env-guard/integrations/vite";
export default defineConfig({ plugins: [envGuardPlugin({ schema: { ... } })] });
```

## License

MIT
