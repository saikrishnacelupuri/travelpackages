import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TripView } from "@/components/trip-view";
import { duration, money } from "@/lib/format";
import { liveTrip } from "@/lib/trips";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;
// Built on first visit, then cached.
export const generateStaticParams = () => [];

const find = async (params: Props["params"]) => (await liveTrip((await params).slug)) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = await find(params);
  return { title: `${trip.title}, ${duration(trip)}, from ${money(trip.price)}`, description: trip.summary };
}

export default async function TripPage({ params }: Props) {
  return <TripView trip={await find(params)} />;
}
