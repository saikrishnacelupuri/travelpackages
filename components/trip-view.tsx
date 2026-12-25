import Link from "next/link";
import { reelsFor } from "@/lib/reels";
import type { Trip } from "@/lib/types";
import { Enquiry } from "./enquiry";
import { Reels } from "./reels";
import { Scene } from "./scene";
import { SellerDetails } from "./seller-details";

export function TripView({ trip }: { trip: Trip }) {
  return (
    <div className="wrap detail">
      <article>
        <div className="head">
          <div className="banner"><Scene name={trip.scene} /></div>
          <div>
            <Link href="/">All packages</Link>
            <h1>{trip.title}</h1>
            <p className="place">{trip.place}</p>
            <p className="lead">{trip.summary}</p>
          </div>
        </div>
        <Reels title="Watch the trip" items={reelsFor([trip])} />
        <h2>Day by day</h2>
        <ol className="days">
          {trip.itinerary.map(([title, detail], i) => (
            <li key={i}><span className="day">Day {i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>
          ))}
        </ol>
        <div className="lists">
          <section><h2>Included</h2><ul className="yes">{trip.included.map((x, i) => <li key={i}>{x}</li>)}</ul></section>
          {trip.excluded.length > 0 && <section><h2>Not included</h2><ul className="no">{trip.excluded.map((x, i) => <li key={i}>{x}</li>)}</ul></section>}
        </div>
        {trip.seller && <div className="mobile-seller"><SellerDetails seller={trip.seller} /></div>}
      </article>
      <Enquiry trip={trip} />
    </div>
  );
}
