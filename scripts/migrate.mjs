import { readFile } from "node:fs/promises";
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.log("No DATABASE_URL, so the site will show sample trips only.");
} else {
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    // One statement batch in a transaction; the lock stops two builds colliding.
    await client.query("begin; select pg_advisory_xact_lock(727001);");
    await client.query(await readFile(new URL("../db/schema.sql", import.meta.url), "utf8"));
    await client.query("commit");
    console.log("Database is up to date.");
  } finally {
    await client.end();
  }
}
