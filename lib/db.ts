import "server-only";
import { Pool, type QueryResultRow } from "pg";
import { connection } from "@/db/connection.mjs";

const shared = globalThis as { pool?: Pool };
const pool = () => (shared.pool ??= new Pool({ ...connection(), max: 5 }));

export async function query<T extends QueryResultRow>(text: string, values: unknown[] = []) {
  return (await pool().query<T>(text, values)).rows;
}
