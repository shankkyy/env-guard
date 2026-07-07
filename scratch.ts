import dotenv from "dotenv";
import { guardEnv } from "env-guard";

// Load .env file
dotenv.config();

try {
  const result = guardEnv({
    schema: {
      PORT:         { type: "number", default: "3000" },
      DATABASE_URL: { required: true, type: "url" },
    },
    onError: "throw",
  });
  
  console.log(" Validation PASSED!");
  console.log("Parsed values:", result.parsed);
  console.log("PORT:", result.parsed.PORT, "Type:", typeof result.parsed.PORT);
  console.log("DATABASE_URL:", result.parsed.DATABASE_URL);
  
} catch (e) {
  console.log(" Caught error:\n", e.message);
}