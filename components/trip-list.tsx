"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/arc/badge/badge";
import { Button } from "@/components/arc/button/button";
import { ChipGroup } from "@/components/arc/chip-group/chip-group";
import { EmptyState } from "@/components/arc/empty-state/empty-state";
import { SearchField } from "@/components/arc/search-field/search-field";
import { Select } from "@/components/arc/select/select";
import { money } from "@/lib/format";
import { PACKAGES, type Trip } from "@/lib/packages";
import { SITE } from "@/lib/site";
import { Scene } from "./scene";

const ANY = "any";
const NONE = { q: "", region: "", length: ANY, budget: ANY, sort: ANY };
type Filters = typeof NONE;

const LENGTHS: Record<string, { label: string; test: (nights: number) => boolean }> = {
  short: { label: "Up to 4 nights", test: (n) => n <= 4 },
  medium: { label: "5 to 6 nights", test: (n) => n === 5 || n === 6 },
  long: { label: "7 nights or more", test: (n) => n >= 7 },
};
const SORTS: Record<string, { label: string; compare: (a: Trip, b: Trip) => number }> = {
  "price-low": { label: "Lowest price", compare: (a, b) => a.price - b.price },
  "price-high": { label: "Highest price", compare: (a, b) => b.price - a.price },
  shortest: { label: "Shortest trip", compare: (a, b) => a.nights - b.nights },
};

const REGIONS = [...new Set(PACKAGES.map((t) => t.region))];
const LENGTH_OPTIONS = [{ value: ANY, label: "Any length" }, ...Object.entries(LENGTHS).map(([value, l]) => ({ value, label: l.label }))];
const BUDGET_OPTIONS = [{ value: ANY, label: "Any budget" }, ...SITE.budgets.map((n) => ({ value: String(n), label: `Up to ${money(n)}` }))];
const SORT_OPTIONS = [{ value: ANY, label: "Our order" }, ...Object.entries(SORTS).map(([value, s]) => ({ value, label: s.label }))];

function filterTrips(f: Filters) {
  const q = f.q.trim().toLowerCase();
  const found = PACKAGES.filter((t) =>
    (!q || `${t.title} ${t.place} ${t.region} ${t.summary}`.toLowerCase().includes(q)) &&
    (!f.region || t.region === f.region) &&
    (f.length === ANY || LENGTHS[f.length].test(t.nights)) &&
    (f.budget === ANY || t.price <= Number(f.budget)));
  return f.sort === ANY ? found : found.sort(SORTS[f.sort].compare);
}

/** Reads filters from a shared link, ignoring anything we don't offer. */
function filtersFromUrl(): Filters {
  const params = new URLSearchParams(window.location.search);
  const pick = (key: string, allowed: string[], fallback: string) => {
    const value = params.get(key);
    return value && allowed.includes(value) ? value : fallback;
  };
  return {
    q: params.get("q") ?? "",
    region: pick("region", REGIONS, ""),
    length: pick("length", Object.keys(LENGTHS), ANY),
    budget: pick("budget", SITE.budgets.map(String), ANY),
    sort: pick("sort", Object.keys(SORTS), ANY),
  };
}

export function TripList() {
  const [filters, setFilters] = useState<Filters>(NONE);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = filtersFromUrl();
    setFilters(saved);
    // Don't hide filters that arrived already set.
    setOpen(saved.length !== ANY || saved.budget !== ANY || saved.sort !== ANY);
  }, []);

  function update(change: Partial<Filters>) {
    const next = { ...filters, ...change };
    setFilters(next);
    // Keep filters in the address so a filtered list can be shared and survives Back.
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) if (value.trim() && value !== ANY) params.set(key, value.trim());
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  }

  const trips = filterTrips(filters);

  return (
    <>
      <search className="filters" aria-label="Filter trips">
        <div className="wrap">
          <div className="find">
            <SearchField label="Search" placeholder="Morocco, beach, desert" value={filters.q} onValueChange={(q) => update({ q })} />
            <Button className="more" variant="secondary" size="lg" aria-expanded={open} aria-controls="more-filters" onClick={() => setOpen(!open)}>Filters</Button>
          </div>
          <div id="more-filters" className="selects" data-open={open}>
            <Select label="Trip length" options={LENGTH_OPTIONS} value={filters.length} onValueChange={(length) => update({ length })} />
            <Select label="Budget per person" options={BUDGET_OPTIONS} value={filters.budget} onValueChange={(budget) => update({ budget })} />
            <Select label="Sort by" options={SORT_OPTIONS} value={filters.sort} onValueChange={(sort) => update({ sort })} />
          </div>
          <ChipGroup className="regions" label="Region" options={REGIONS.map((r) => ({ value: r, label: r }))} value={filters.region ? [filters.region] : []} onValueChange={([region = ""]) => update({ region })} />
        </div>
      </search>

      <div className="wrap results">
        <h2 aria-live="polite">{trips.length} {trips.length === 1 ? "trip" : "trips"}</h2>
        {trips.length === 0 && (
          <EmptyState title="No trips match" description="Try a different place, length or budget." action={<Button onClick={() => update(NONE)}>Clear filters</Button>} />
        )}
        <ul className="grid">
          {trips.map((trip) => (
            <li key={trip.id}>
              <Link className="card" href={`/trips/${trip.id}`}>
                <div className="poster"><Scene trip={trip} /></div>
                <div className="card-title"><h3>{trip.title}</h3><Badge size="lg">{`${trip.nights} nights`}</Badge></div>
                <p className="place">{trip.place}</p>
                <p className="summary">{trip.summary}</p>
                <p className="meta"><span>From <strong>{money(trip.price)}</strong> per person</span><span className="dates">{trip.dates}</span></p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
