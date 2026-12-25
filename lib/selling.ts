/** Selling needs Clerk's keys. Without them the site shows sample trips and never opens the database. */
export const SELLING_OPEN = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);
