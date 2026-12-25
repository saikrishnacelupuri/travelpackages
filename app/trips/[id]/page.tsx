import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Enquiry } from "@/components/enquiry";
import { Reels } from "@/components/reels";
import { Scene } from "@/components/scene";
import { duration, money } from "@/lib/format";
import { PACKAGES } from "@/lib/packages";
import { parseReel } from "@/lib/reels";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PACKAGES.map(({ id }) => ({ id }));

const find = async (params: Props["params"]) => {
  const { id } = await params;
  return PACKAGES.find((t) => t.id === id) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = await find(params);
  return { title: `${trip.title}, ${duration(trip)}, from ${money(trip.price)}`, description: trip.summary };
}

export default async function TripPage({ params }: Props) {
  const trip = await find(params);
  return (
    <div className="wrap detail">
      <article>
        <div className="head">
          <div className="banner"><Scene trip={trip} /></div>
          <div>
            <Link href="/">All trips</Link>
            <h1>{trip.title}</h1>
            <p className="place">{trip.place}</p>
            <p className="lead">{trip.summary}</p>
          </div>
        </div>
        <Reels title="Watch the trip" items={trip.reels.map((link, i) => ({ ...parseReel(link), label: `${trip.title} reel ${i + 1}` }))} />
        <h2>Day by day</h2>
        <ol className="days">
          {trip.itinerary.map(([title, detail], i) => (
            <li key={title}><span className="day">Day {i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>
          ))}
        </ol>
        <div className="lists">
          <section><h2>Included</h2><ul className="yes">{trip.included.map((x) => <li key={x}>{x}</li>)}</ul></section>
          <section><h2>Not included</h2><ul className="no">{trip.excluded.map((x) => <li key={x}>{x}</li>)}</ul></section>
        </div>
      </article>
      <Enquiry trip={trip} />
    </div>
  );
}
