import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SELLING_OPEN } from "./selling";

export async function currentUserId() {
  return SELLING_OPEN ? (await auth()).userId : null;
}

export async function requireUser() {
  if (!SELLING_OPEN) redirect("/sell");
  return (await currentUserId()) ?? redirect("/sign-in");
}

/** Admins have {"role": "admin"} in their Clerk public metadata, which only the Clerk Dashboard or API can set. */
export async function isAdmin() {
  return SELLING_OPEN && (await currentUser())?.publicMetadata.role === "admin";
}
