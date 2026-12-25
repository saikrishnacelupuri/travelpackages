import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reels } from "@/components/reels";
import { TripGrid } from "@/components/trip-grid";
import { reelsFor } from "@/lib/reels";
import { instagramUrl } from "@/lib/site";
import { sellerPage } from "@/lib/trips";

type Props = { params: Promise<{ handle: string }> };

export const revalidate = 300;
export const generateStaticParams = () => [];

const find = async (params: Props["params"]) => (await sellerPage((await params).handle)) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seller } = await find(params);
  return { title: seller.name, description: `Travel packages from ${seller.name}, ${seller.town}.` };
}

export default async function SellerPage({ params }: Props) {
  const { seller, trips } = await find(params);
  return (
    <>
      <div className="wrap intro">
        <h1>{seller.name}</h1>
        <p>{seller.town}, UK. <a href={instagramUrl(seller.instagram)} target="_blank" rel="noopener">@{seller.instagram} on Instagram</a></p>
      </div>
      <div className="wrap results"><h2>{trips.length} {trips.length === 1 ? "package" : "packages"}</h2><TripGrid trips={trips} /></div>
      <div className="wrap"><Reels title="Watch the reels" items={reelsFor(trips)} /></div>
    </>
  );
}
