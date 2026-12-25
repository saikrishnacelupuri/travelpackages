import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { SELLING_OPEN } from "@/lib/selling";

export function AccountBar() {
  if (!SELLING_OPEN) return null;
  return <div className="account-bar"><div className="wrap"><Link href="/dashboard">Your packages</Link><UserButton /></div></div>;
}
