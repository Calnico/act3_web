import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { btree_gist } from "@electric-sql/pglite/contrib/btree_gist";

test("PostgreSQL schema, repeatable seed, stock and reservation constraints", async () => {
  const pg = new PGlite({ extensions: { btree_gist } });
  try {
    const schema = await readFile(
      new URL("../database/schema.sql", import.meta.url),
      "utf8",
    );
    const seed = await readFile(
      new URL("../database/seed.sql", import.meta.url),
      "utf8",
    );
    await pg.exec(schema);
    await pg.exec(seed);
    await pg.exec(seed);
    const count = await pg.query("SELECT count(*)::int AS n FROM books");
    assert.equal(count.rows[0].n, 12);
    const user = (
      await pg.query("SELECT id FROM users WHERE auth0_sub='seed|academic'")
    ).rows[0].id;
    await pg.query(
      "INSERT INTO reservations(user_id,space_id,starts_at,ends_at) VALUES($1,1,$2,$3)",
      [user, "2030-01-01T10:00Z", "2030-01-01T11:00Z"],
    );
    await assert.rejects(
      pg.query(
        "INSERT INTO reservations(user_id,space_id,starts_at,ends_at) VALUES($1,1,$2,$3)",
        [user, "2030-01-01T10:30Z", "2030-01-01T11:30Z"],
      ),
      (e) => e.code === "23P01",
    );
    await pg.query(
      "INSERT INTO reservations(user_id,space_id,starts_at,ends_at) VALUES($1,1,$2,$3)",
      [user, "2030-01-01T11:00Z", "2030-01-01T12:00Z"],
    );
    await pg.exec(
      "UPDATE reservations SET cancelled_at=now() WHERE space_id=1",
    );
    await pg.query(
      "INSERT INTO reservations(user_id,space_id,starts_at,ends_at) VALUES($1,1,$2,$3)",
      [user, "2030-01-01T10:00Z", "2030-01-01T11:00Z"],
    );
    await assert.rejects(
      pg.exec("UPDATE books SET stock=-1 WHERE id=1"),
      (e) => e.code === "23514",
    );
    const before = (await pg.query("SELECT stock FROM books WHERE id=1"))
      .rows[0].stock;
    const update = await pg.query(
      "UPDATE books SET stock=stock-1000 WHERE id=1 AND stock>=1000 RETURNING id",
    );
    assert.equal(update.rows.length, 0);
    assert.equal(
      (await pg.query("SELECT stock FROM books WHERE id=1")).rows[0].stock,
      before,
    );
  } finally {
    await pg.close();
  }
});
