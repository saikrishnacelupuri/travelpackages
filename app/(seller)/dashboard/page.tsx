import Link from "next/link";
import { redirect } from "next/navigation";
import { DeleteTrip } from "@/components/delete-trip";
import { LinkButton } from "@/components/link-button";
import { StatusBadge } from "@/components/status-badge";
import { isAdmin, requireUser } from "@/lib/auth";
import { duration, money } from "@/lib/format";
import { getSeller, sellerTrips } from "@/lib/trips";

export default async function Dashboard() {
  const userId = await requireUser();
  const admin = await isAdmin();
  const seller = await getSeller(userId);
  if (!seller) redirect("/dashboard/profile");
  const trips = await sellerTrips(userId);
  return (
    <div className="wrap page narrow">
      <h1>{seller.name}</h1>
      <p className="lead">{trips.some((t) => t.status === "live") ? <>Link this page from your Instagram bio: <Link href={`/sellers/${seller.instagram}`}>your public page</Link></> : "Your public page opens when your first package is approved."}</p>
      <div className="actions" style={{ marginTop: "1.5rem" }}>
        <LinkButton href="/dashboard/trips/new">Add a package</LinkButton>
        <Link href="/dashboard/profile">Business details</Link>
        {admin && <Link href="/admin">Review packages</Link>}
      </div>
      <ul className="manage">
        {trips.map((trip) => (
          <li key={trip.id}>
            <div className="manage-head"><h2>{trip.title}</h2><StatusBadge status={trip.status} /></div>
            <p>{duration(trip)}, from {money(trip.price)} per person</p>
            {trip.status === "rejected" && <p className="error">{trip.reviewNote}</p>}
            <div className="actions">
              <Link href={`/dashboard/trips/${trip.id}`}>Edit</Link>
              <Link href={trip.status === "live" ? `/trips/${trip.slug}` : `/dashboard/trips/${trip.id}/preview`}>{trip.status === "live" ? "View" : "Preview"}</Link>
              <DeleteTrip id={trip.id} title={trip.title} />
            </div>
          </li>
        ))}
      </ul>
      {!trips.length && <p className="lead">You haven&apos;t added any packages yet.</p>}
    </div>
  );
}
