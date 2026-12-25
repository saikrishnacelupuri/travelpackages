export interface Reel {
  code: string;
  embed: string;
}

/** Turns a copied Instagram link into its embed address. A bad link stops the build, so it can't go live as an empty box. */
export function parseReel(link: string): Reel {
  const match = link.trim().match(/^https:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(reels?|p)\/([\w-]+)\/?(?:[?#].*)?$/);
  if (!match) throw new Error(`Not an Instagram reel link: "${link}". Use the link from Share > Copy link in Instagram.`);
  const [, kind, code] = match;
  return { code, embed: `https://www.instagram.com/${kind === "p" ? "p" : "reel"}/${code}/embed/` };
}
