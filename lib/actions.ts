"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { currentUserId, isAdmin } from "./auth";
import { query } from "./db";
import { getSeller } from "./trips";
import type { Errors, TripInput } from "./types";
import { checkProfile, checkTrip, type ProfileInput } from "./validate";

type Result<T> = { ok: true } | { ok: false; message?: string; errors?: Errors<T> };

const SIGNED_OUT = { ok: false, message: "You've been signed out. Open the sign-in page in a new tab, sign in, then save again." } as const;
const MAX_TRIPS = 50;

/** Public pages are cached, so clear them whenever something on them may have changed. */
const refresh = () => revalidatePath("/", "layout");

export async function saveProfile(input: ProfileInput): Promise<Result<ProfileInput>> {
  const userId = await currentUserId();
  if (!userId) return SIGNED_OUT;
  const { seller, errors } = checkProfile(input);
  if (Object.keys(errors).length) return { ok: false, errors };

  const before = await getSeller(userId);
  try {
    await query(
      `insert into marketplace.seller (user_id, name, town, instagram, whatsapp, email, atol) values ($1, $2, $3, $4, $5, $6, $7)
       on conflict (user_id) do update set name = $2, town = $3, instagram = $4, whatsapp = $5, email = $6, atol = $7`,
      [userId, seller.name, seller.town, seller.instagram, seller.whatsapp, seller.email, seller.atol]);
  } catch (error) {
    if ((error as { code?: string }).code === "23505") return { ok: false, errors: { instagram: "Another seller already uses this Instagram account" } };
    throw error;
  }
  // Approval covers who the seller is, so changing that means checking again.
  if (before && Object.keys(seller).some((key) => seller[key as keyof typeof seller] !== before[key as keyof typeof before])) {
    await query("update marketplace.trip set status = 'pending', updated_at = now() where seller_id = $1 and status in ('live', 'pending')", [userId]);
  }
  refresh();
  return { ok: true };
}

export async function saveTrip(id: string | null, input: TripInput): Promise<Result<TripInput>> {
  const userId = await currentUserId();
  if (!userId) return SIGNED_OUT;
  if (!(await getSeller(userId))) return { ok: false, message: "Add your business details before adding a package." };
  const { trip, errors } = checkTrip(input);
  if (Object.keys(errors).length) return { ok: false, errors };

  const values = [userId, trip.title, trip.place, trip.region, trip.nights, trip.price, trip.scene, trip.dates, trip.summary,
    JSON.stringify(trip.reels), JSON.stringify(trip.itinerary), JSON.stringify(trip.included), JSON.stringify(trip.excluded)];
  if (id) {
    const saved = await query(
      `update marketplace.trip set title = $2, place = $3, region = $4, nights = $5, price = $6, scene = $7, dates = $8, summary = $9,
         reels = $10, itinerary = $11, included = $12, excluded = $13, status = 'pending', review_note = '', updated_at = now()
       where seller_id = $1 and id::text = $14 returning id`, [...values, String(id)]);
    if (!saved.length) return { ok: false, message: "This package no longer exists." };
  } else {
    const [{ count }] = await query<{ count: number }>("select count(*)::int as count from marketplace.trip where seller_id = $1", [userId]);
    if (count >= MAX_TRIPS) return { ok: false, message: `You can list up to ${MAX_TRIPS} packages. Delete one to add another.` };
    const words = trip.title.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "trip";
    await query(
      `insert into marketplace.trip (seller_id, title, place, region, nights, price, scene, dates, summary, reels, itinerary, included, excluded, slug)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`, [...values, `${words}-${randomBytes(4).toString("hex")}`]);
  }
  refresh();
  return { ok: true };
}

export async function deleteTrip(id: string): Promise<Result<never>> {
  const userId = await currentUserId();
  if (!userId) return SIGNED_OUT;
  await query("delete from marketplace.trip where seller_id = $1 and id::text = $2", [userId, String(id)]);
  refresh();
  return { ok: true };
}

/** `seen` is the version the admin looked at, so an edit made meanwhile can't be approved unread. */
export async function reviewTrip(id: string, decision: "live" | "rejected", note: string, seen: string): Promise<Result<never>> {
  if (!(await isAdmin())) return { ok: false, message: "Only an admin can do this." };
  if (decision !== "live" && decision !== "rejected") return { ok: false, message: "Choose approve or send back." };
  const reason = String(note).trim().slice(0, 500);
  if (decision === "rejected" && !reason) return { ok: false, message: "Tell the seller what to change." };
  const saved = await query(
    "update marketplace.trip set status = $2, review_note = $3, updated_at = now() where id::text = $1 and updated_at::text = $4 returning id",
    [String(id), decision, decision === "live" ? "" : reason, String(seen)]);
  if (!saved.length) return { ok: false, message: "The seller changed this package while you were looking. Reload to see the new version." };
  refresh();
  return { ok: true };
}
