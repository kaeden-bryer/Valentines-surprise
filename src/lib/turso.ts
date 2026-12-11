import { createClient } from "@libsql/client/web";

const tursoUrl = import.meta.env.VITE_TURSO_DATABASE_URL!;
const tursoAnonKey = import.meta.env.VITE_TURSO_AUTH_TOKEN;

console.log("Connecting to Turso database...");
console.log("TURSO_DATABASE_URL:", tursoUrl);

export const turso = createClient({
  url: tursoUrl,
  authToken: tursoAnonKey,
});