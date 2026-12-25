import "server-only";
import { cache } from "react";
import { query } from "./db";
import { SAMPLES } from "./samples";
import { SELLING_OPEN } from "./selling";
import type { ManagedTrip, Seller, Trip } from "./types";

const SELECT = `select t.id, t.slug, t.seller_id as "sellerId", t.status, t.review_note as "reviewNote", t.version,
  t.title, t.place, t.region, t.nights, t.price, t.scene, t.dates, t.summary, t.reels, t.itinerary, t.included, t.excluded,
  json_object('name', s.name, 'town', s.town, 'instagram', s.instagram, 'whatsapp', s.whatsapp, 'email', s.email, 'atol', s.atol) as seller
  from trip t join seller s on s.user_id = t.seller_id`;

const JSON_COLUMNS = ["reels", "itinerary", "included", "excluded", "seller"] as const;

async function select(rest: string, params: string[] = []): Promise<ManagedTrip[]> {
  const rows = await query<Record<string, unknown>>(`${SELECT} ${rest}`, params);
  return rows.map((row) => {
    for (const key of JSON_COLUMNS) row[key] = JSON.parse(row[key] as string);
    return { ...row, version: String(row.version) } as unknown as ManagedTrip;
  });
}

/** Drops the internal fields, so they never reach a public page. */
const toPublic = ({ id, sellerId, status, reviewNote, version, ...trip }: ManagedTrip): Trip => trip;

export async function liveTrips(): Promise<Trip[]> {
  if (!SELLING_OPEN) return SAMPLES;
  return (await select("where t.status = 'live' order by t.created_at desc")).map(toPublic);
}

/** Cached for one request, because a page and its metadata both ask. */
export const liveTrip = cache(async (slug: string): Promise<Trip | undefined> => {
  if (!SELLING_OPEN) return SAMPLES.find((t) => t.slug === slug);
  return (await select("where t.status = 'live' and t.slug = ?1", [slug])).map(toPublic)[0];
});

export const sellerPage = cache(async (handle: string) => {
  if (!SELLING_OPEN) return null;
  const trips = (await select("where t.status = 'live' and s.instagram = ?1 order by t.created_at desc", [handle.toLowerCase()])).map(toPublic);
  // A seller has no public page until something of theirs has been approved.
  return trips.length ? { seller: trips[0].seller!, trips } : null;
});

export const sellerTrips = (userId: string) => select(`where t.seller_id = ?1 order by t.created_at desc`, [userId]);

export const allTrips = () => select(`order by t.updated_at desc`);

export async function managedTrip(id: string): Promise<ManagedTrip | undefined> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return undefined;
  return (await select(`where t.id = ?1`, [id]))[0];
}

export async function getSeller(userId: string): Promise<Seller | undefined> {
  return (await query<Seller>("select name, town, instagram, whatsapp, email, atol from seller where user_id = ?1", [userId]))[0];
}
