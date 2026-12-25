import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { duration, money } from "@/lib/format";
import { SCENES } from "@/lib/scenes";
import { SITE } from "@/lib/site";
import { liveTrip } from "@/lib/trips";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Trip name, length and starting price";
export const dynamic = "force-dynamic";

/** The preview shown when a trip link is pasted into a chat. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const trip = (await liveTrip((await params).slug)) ?? notFound();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="473" height="630">${SCENES[trip.scene]}</svg>`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff", color: "#18323a" }}>
      <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`} width={473} height={630} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", flex: 1 }}>
        <div style={{ fontSize: 30, color: "#50666c" }}>{trip.seller?.name ?? SITE.name}</div>
        <div style={{ fontSize: trip.title.length > 12 ? 60 : 104, letterSpacing: -2, marginTop: 8 }}>{trip.title}</div>
        <div style={{ fontSize: 38, marginTop: 20 }}>{duration(trip)}</div>
        <div style={{ fontSize: 38, marginTop: 6, color: "#b93526" }}>{`From ${money(trip.price)} per person`}</div>
      </div>
    </div>,
    size,
  );
}
