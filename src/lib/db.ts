import "server-only";
import postgres from "postgres";
const globalDb = globalThis as unknown as { sql?: ReturnType<typeof postgres> };
export function db() {
  if (!process.env.DATABASE_URL)
    throw new Error("DATABASE_URL is not configured");
  return (globalDb.sql ??= postgres(process.env.DATABASE_URL, {
    max: 5,
    prepare: false,
  }));
}
