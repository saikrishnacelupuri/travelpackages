import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewActions } from "@/components/review-actions";
import { StatusBadge } from "@/components/status-badge";
import { isAdmin, requireUser } from "@/lib/auth";
import { duration, money } from "@/lib/format";
import { instagramUrl } from "@/lib/site";
import { allTrips } from "@/lib/trips";
import type { ManagedTrip } from "@/lib/types";

export default async function AdminPage() {
  await requireUser();
  if (!(await isAdmin())) notFound();
  const trips = await allTrips();
  return (
    <div className="wrap page narrow">
      <h1>Review packages</h1>
      <p className="lead">Before approving a new seller, message their Instagram account to confirm this listing is theirs.</p>
      <Group title="Waiting" trips={trips.filter((t) => t.status === "pending")} empty="Nothing to check." />
      <Group title="Live" trips={trips.filter((t) => t.status === "live")} empty="No live packages." />
    </div>
  );
}

function Group({ title, trips, empty }: { title: string; trips: ManagedTrip[]; empty: string }) {
  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>{title} ({trips.length})</h2>
      {!trips.length && <p>{empty}</p>}
      <ul className="manage">
        {trips.map((trip) => (
          <li key={trip.id}>
            <div className="manage-head"><h3>{trip.title}</h3><StatusBadge status={trip.status} /></div>
            <p>{trip.seller!.name}, {trip.seller!.town}. {duration(trip)}, from {money(trip.price)}</p>
            <div className="actions">
              <Link href={`/dashboard/trips/${trip.id}/preview`} target="_blank">Preview</Link>
              <a href={instagramUrl(trip.seller!.instagram)} target="_blank" rel="noopener">@{trip.seller!.instagram}</a>
            </div>
            <ReviewActions id={trip.id} title={trip.title} version={trip.version} live={trip.status === "live"} />
          </li>
        ))}
      </ul>
    </section>
  );
}
