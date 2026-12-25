import "server-only";
import { query } from "./db";
import { SAMPLES } from "./samples";
import { SELLING_OPEN } from "./selling";
import type { ManagedTrip, Seller, Trip } from "./types";

const SELECT = `select t.id, t.slug, t.seller_id as "sellerId", t.status, t.review_note as "reviewNote", t.updated_at::text as version,
  t.title, t.place, t.region, t.nights, t.price, t.scene, t.dates, t.summary, t.reels, t.itinerary, t.included, t.excluded,
  json_build_object('name', s.name, 'town', s.town, 'instagram', s.instagram, 'whatsapp', s.whatsapp, 'email', s.email, 'atol', s.atol) as seller
  from marketplace.trip t join marketplace.seller s on s.user_id = t.seller_id`;

/** Drops the internal fields, so they never reach a public page. */
const toPublic = ({ id, sellerId, status, reviewNote, version, ...trip }: ManagedTrip): Trip => trip;

export async function liveTrips(): Promise<Trip[]> {
  if (!SELLING_OPEN) return SAMPLES;
  return (await query<ManagedTrip>(`${SELECT} where t.status = 'live' order by t.created_at desc`)).map(toPublic);
}

export async function liveTrip(slug: string): Promise<Trip | undefined> {
  if (!SELLING_OPEN) return SAMPLES.find((t) => t.slug === slug);
  return (await query<ManagedTrip>(`${SELECT} where t.status = 'live' and t.slug = $1`, [slug])).map(toPublic)[0];
}

export async function sellerPage(handle: string) {
  if (!SELLING_OPEN) return null;
  const trips = await query<ManagedTrip>(`${SELECT} where t.status = 'live' and s.instagram = $1 order by t.created_at desc`, [handle.toLowerCase()]);
  // A seller has no public page until something of theirs has been approved.
  return trips.length ? { seller: trips[0].seller!, trips: trips.map(toPublic) } : null;
}

export const sellerTrips = (userId: string) => query<ManagedTrip>(`${SELECT} where t.seller_id = $1 order by t.created_at desc`, [userId]);

export const allTrips = () => query<ManagedTrip>(`${SELECT} order by t.updated_at desc`);

export async function managedTrip(id: string): Promise<ManagedTrip | undefined> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return undefined;
  return (await query<ManagedTrip>(`${SELECT} where t.id = $1`, [id]))[0];
}

export async function getSeller(userId: string): Promise<Seller | undefined> {
  return (await query<Seller>("select name, town, instagram, whatsapp, email, atol from marketplace.seller where user_id = $1", [userId]))[0];
}
