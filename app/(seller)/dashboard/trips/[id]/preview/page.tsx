import Link from "next/link";
import { notFound } from "next/navigation";
import { TripView } from "@/components/trip-view";
import { isAdmin, requireUser } from "@/lib/auth";
import { managedTrip } from "@/lib/trips";

export default async function PreviewTripPage({ params }: { params: Promise<{ id: string }> }) {
  const userId = await requireUser();
  const trip = await managedTrip((await params).id);
  if (!trip || (trip.sellerId !== userId && !(await isAdmin()))) notFound();
  return (
    <>
      <div className="banner-note"><div className="wrap">Preview only. <Link href={trip.sellerId === userId ? "/dashboard" : "/admin"}>Go back</Link></div></div>
      <TripView trip={trip} />
    </>
  );
}
