import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUserId } from "@/lib/auth";
import { SELLING_OPEN } from "@/lib/selling";

export const metadata: Metadata = { title: "Sell your packages" };

export default async function SellPage() {
  if (await currentUserId()) redirect("/dashboard");
  return (
    <div className="wrap page sell">
      <div>
        <h1>Sell your packages</h1>
        <p className="lead">For travel businesses based in the UK. Travellers message you directly, so you take the booking and the payment.</p>
        <ol className="steps">
          <li><span>Create an account and add your business and Instagram.</span></li>
          <li><span>Add each package with its price, daily plan and reels.</span></li>
          <li><span>We check it, then it goes live. You also get a page listing all your packages to link from your bio.</span></li>
        </ol>
      </div>
      {SELLING_OPEN ? <SignUp routing="hash" /> : <p className="lead"><strong>Seller accounts aren&apos;t open yet.</strong></p>}
    </div>
  );
}
