import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

type Statement = [sql: string, params?: (string | number)[]];

/** The parts of Cloudflare's D1 binding this site uses. */
interface Prepared {
  bind(...params: (string | number)[]): Prepared;
  all<T>(): Promise<{ results: T[] }>;
}
interface Database {
  prepare(sql: string): Prepared;
  batch(statements: Prepared[]): Promise<unknown>;
}

const database = () => (getCloudflareContext().env as unknown as { DB: Database }).DB;

/** Runs one statement and returns its rows. Placeholders are ?1, ?2 and so on. */
export async function query<T>(...[sql, params = []]: Statement) {
  return (await database().prepare(sql).bind(...params).all<T>()).results;
}

/** Runs several statements together: all of them take effect, or none do. */
export async function together(statements: Statement[]) {
  const db = database();
  await db.batch(statements.map(([sql, params = []]) => db.prepare(sql).bind(...params)));
}
