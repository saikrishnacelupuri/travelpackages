import { redirect } from "next/navigation";
import { TripForm } from "@/components/trip-form";
import { requireUser } from "@/lib/auth";
import { getSeller } from "@/lib/trips";

export default async function NewTripPage() {
  const userId = await requireUser();
  if (!(await getSeller(userId))) redirect("/dashboard/profile");
  return <div className="wrap page narrow"><h1>Add a package</h1><p className="lead">We check each package before it goes live.</p><TripForm /></div>;
}
