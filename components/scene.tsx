import type { Trip } from "@/lib/packages";
import { SCENES } from "@/lib/scenes";

/** A trip's photo, or its poster illustration when it has none. */
export function Scene({ trip }: { trip: Trip }) {
  if (trip.image) return <img src={trip.image} alt={trip.title} />;
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SCENES[trip.scene] }} />
  );
}
