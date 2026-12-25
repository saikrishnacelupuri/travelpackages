import { notFound } from "next/navigation";
import { TripForm } from "@/components/trip-form";
import { requireUser } from "@/lib/auth";
import { managedTrip } from "@/lib/trips";

export default async function EditTripPage({ params }: { params: Promise<{ id: string }> }) {
  const userId = await requireUser();
  const trip = await managedTrip((await params).id);
  if (!trip || trip.sellerId !== userId) notFound();
  return <div className="wrap page narrow"><h1>Edit {trip.title}</h1><p className="lead">Saving takes this package off the site until we&apos;ve checked it again.</p><TripForm trip={trip} /></div>;
}
