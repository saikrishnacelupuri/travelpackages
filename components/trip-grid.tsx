import Link from "next/link";
import { Badge } from "@/components/arc/badge/badge";
import { money, nights } from "@/lib/format";
import type { Trip } from "@/lib/types";
import { Scene } from "./scene";

export function TripGrid({ trips }: { trips: Trip[] }) {
  return (
    <ul className="grid">
      {trips.map((trip) => (
        <li key={trip.slug}>
          <Link className="card" href={`/trips/${trip.slug}`}>
            <div className="poster"><Scene name={trip.scene} /></div>
            <div className="card-title"><h3>{trip.title}</h3><Badge size="lg">{nights(trip.nights)}</Badge></div>
            <p className="place">{trip.place}</p>
            <p className="summary">{trip.summary}</p>
            <p className="meta"><span>From <strong>{money(trip.price)}</strong> per person</span><span className="dates">{trip.dates}</span><span className="by">{trip.seller ? `Sold by ${trip.seller.name}` : "Example package"}</span></p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
