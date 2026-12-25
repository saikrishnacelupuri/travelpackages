/** Selling needs a database and Clerk's keys. Without them the site shows sample trips. */
export const SELLING_OPEN = Boolean((process.env.DATABASE_URL || process.env.POSTGRES_URL) && process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);
