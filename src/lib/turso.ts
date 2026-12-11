import "dotenv/config";
import { createClient } from "@libsql/client";

const tursoUrl = process.env.VITE_TURSO_DATABASE_URL!;
const tursoAnonKey = process.env.VITE_TURSO_AUTH_TOKEN;

console.log("Connecting to Turso database...");
console.log("TURSO_DATABASE_URL:", tursoUrl);

export const turso = createClient({
  url: tursoUrl,
  authToken: tursoAnonKey,
});

const result = await turso.execute("SELECT * FROM adventure");
console.log(result);