import type { PoolConfig } from "pg";

export const databaseUrl: string;
export function connection(): Pick<PoolConfig, "connectionString" | "ssl">;
