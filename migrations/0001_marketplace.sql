-- Seller IDs are Clerk user IDs. Clerk holds the accounts.
create table seller (
  user_id text primary key,
  name text not null,
  town text not null,
  instagram text not null unique,
  whatsapp text not null default '',
  email text not null default '',
  atol text not null default '',
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- reels, itinerary, included and excluded hold JSON. version goes up with every change.
create table trip (
  id text primary key,
  slug text not null unique,
  seller_id text not null references seller (user_id) on delete cascade,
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
  reels text not null default '[]' check (json_valid(reels)),
  itinerary text not null check (json_valid(itinerary)),
  included text not null default '[]' check (json_valid(included)),
  excluded text not null default '[]' check (json_valid(excluded)),
  version integer not null default 1,
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index trip_seller_idx on trip (seller_id);
create index trip_status_idx on trip (status, created_at desc);
