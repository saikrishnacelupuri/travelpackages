import { Reels } from "@/components/reels";
import { TripList } from "@/components/trip-list";
import { reelsFor } from "@/lib/reels";
import { SITE } from "@/lib/site";
import { liveTrips } from "@/lib/trips";

export const dynamic = "force-dynamic";

const MAX_REELS = 12;

export default async function Home() {
  const trips = await liveTrips();
  return (
    <>
      <div className="wrap intro">
        <h1>{SITE.heading}</h1>
        <p>{SITE.intro}</p>
      </div>
      <TripList trips={trips} />
      <div className="wrap"><Reels title="Watch the reels" items={reelsFor(trips).slice(0, MAX_REELS)} /></div>
    </>
  );
}
