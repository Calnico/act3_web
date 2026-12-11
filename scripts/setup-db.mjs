import postgres from "postgres";
import { readFile } from "node:fs/promises";
if (!process.env.DATABASE_URL)
  throw new Error("Configura DATABASE_URL en .env.local");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });
try {
  await sql.begin(async (tx) => {
    await tx.unsafe(
      await readFile(
        new URL("../database/schema.sql", import.meta.url),
        "utf8",
      ),
    );
    await tx.unsafe(
      await readFile(new URL("../database/seed.sql", import.meta.url), "utf8"),
    );
  });
  console.log("Esquema y datos de prueba preparados.");
} finally {
  await sql.end();
}
