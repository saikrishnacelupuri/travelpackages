export interface Reel {
  code: string;
  embed: string;
}

/** Turns a copied Instagram link into its embed address, or null if it isn't a reel or post link. */
export function parseReel(link: string): Reel | null {
  const match = link.trim().match(/^https:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(reels?|p)\/([\w-]+)\/?(?:[?#].*)?$/);
  if (!match) return null;
  const [, kind, code] = match;
  return { code, embed: `https://www.instagram.com/${kind === "p" ? "p" : "reel"}/${code}/embed/` };
}

/** Playable reels for some trips, each shown once. */
export function reelsFor(trips: { title: string; reels: string[] }[]) {
  const seen = new Set<string>();
  return trips.flatMap((trip) => trip.reels.flatMap((link, i) => {
    const reel = parseReel(link);
    if (!reel || seen.has(reel.code)) return [];
    seen.add(reel.code);
    return [{ ...reel, label: `${trip.title} reel ${i + 1}` }];
  }));
}
