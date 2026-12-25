import { TripList } from "@/components/trip-list";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <div className="wrap intro">
        <h1>{SITE.heading}</h1>
        <p>{SITE.intro}</p>
      </div>
      <TripList />
    </>
  );
}
