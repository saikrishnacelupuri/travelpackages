/** Shared by the site and scripts/migrate.mjs. POSTGRES_URL is the name the Vercel Supabase integration uses. */
export const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

/** Settings for pg. Hosted databases always use encryption, whatever the copied address says. */
export function connection() {
  const url = new URL(databaseUrl);
  // pg lets sslmode in the address override the ssl setting below.
  url.searchParams.delete("sslmode");
  const local = ["localhost", "127.0.0.1"].includes(url.hostname);
  const ca = process.env.DATABASE_CA_CERT?.replace(/\\n/g, "\n");
  // Supabase signs with its own authority, so its certificate can only be checked when DATABASE_CA_CERT is set.
  return { connectionString: url.href, ssl: local ? false : ca ? { ca } : { rejectUnauthorized: false } };
}
