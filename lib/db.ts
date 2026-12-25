import "server-only";
import { Pool, type QueryResultRow } from "pg";

const shared = globalThis as { pool?: Pool };
const pool = () => (shared.pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 }));

export async function query<T extends QueryResultRow>(text: string, values: unknown[] = []) {
  return (await pool().query<T>(text, values)).rows;
}
