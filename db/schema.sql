-- Safe to run repeatedly; the build runs it whenever a database is connected.

-- A private schema: Supabase's Data API exposes "public", and only this site's server should reach these tables.
create schema if not exists marketplace;

-- Seller IDs are Clerk user IDs; Clerk holds the accounts.
create table if not exists marketplace.seller (
  user_id text primary key,
  name text not null,
  town text not null,
  instagram text not null unique,
  whatsapp text not null default '',
  email text not null default '',
  atol text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists marketplace.trip (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  seller_id text not null references marketplace.seller (user_id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'live', 'rejected')),
  review_note text not null default '',
  title text not null,
  place text not null,
  region text not null,
  nights integer not null check (nights between 1 and 30),
  price integer not null check (price > 0),
  scene text not null,
  dates text not null,
  summary text not null,
  reels jsonb not null default '[]',
  itinerary jsonb not null,
  included jsonb not null default '[]',
  excluded jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists trip_seller_idx on marketplace.trip (seller_id);
create index if not exists trip_status_idx on marketplace.trip (status, created_at desc);

-- No policies on purpose, so other roles see nothing even if this schema is exposed later. The owner role the site uses is unaffected.
alter table marketplace.seller enable row level security;
alter table marketplace.trip enable row level security;
