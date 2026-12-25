import { Reels } from "@/components/reels";
import { TripList } from "@/components/trip-list";
import { PACKAGES } from "@/lib/packages";
import { parseReel } from "@/lib/reels";
import { SITE } from "@/lib/site";

const reels = PACKAGES.flatMap((trip) => trip.reels.map((link, i) => ({ ...parseReel(link), label: `${trip.title} reel ${i + 1}` })))
  .filter((reel, i, all) => all.findIndex((other) => other.code === reel.code) === i);

export default function Home() {
  return (
    <>
      <div className="wrap intro">
        <h1>{SITE.heading}</h1>
        <p>{SITE.intro}</p>
      </div>
      <TripList />
      <div className="wrap"><Reels title="Watch our trips" items={reels} /></div>
    </>
  );
}
