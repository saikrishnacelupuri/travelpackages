import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUserId } from "@/lib/auth";
import { SELLING_OPEN } from "@/lib/selling";

export const metadata: Metadata = { title: "Seller sign in" };

export default async function SignInPage() {
  if (!SELLING_OPEN) redirect("/sell");
  if (await currentUserId()) redirect("/dashboard");
  return <div className="wrap page centred"><SignIn routing="hash" /></div>;
}
