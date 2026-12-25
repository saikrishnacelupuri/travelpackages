import type { SceneName } from "./scenes";

/** Public details. Email and WhatsApp appear only if the seller gave them for enquiries. */
export interface Seller {
  name: string;
  town: string;
  instagram: string;
  whatsapp: string;
  email: string;
  atol: string;
}

export interface TripInput {
  title: string;
  place: string;
  region: string;
  nights: number;
  price: number;
  scene: SceneName;
  dates: string;
  summary: string;
  reels: string[];
  itinerary: [title: string, detail: string][];
  included: string[];
  excluded: string[];
}

export interface Trip extends TripInput {
  slug: string;
  /** null marks a sample trip */
  seller: Seller | null;
}

export type Status = "pending" | "live" | "rejected";

export interface ManagedTrip extends Trip {
  id: string;
  sellerId: string;
  status: Status;
  reviewNote: string;
  version: string;
}

export type Errors<T> = Partial<Record<keyof T, string>>;
