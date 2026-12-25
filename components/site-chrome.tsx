import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/">{SITE.name}</Link>
        <nav aria-label="Main"><Link href="/sell">Sell your packages</Link></nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>{SITE.name}</span>
        <span>You book and pay with the seller, not with us. Check their terms and financial protection first.</span>
      </div>
    </footer>
  );
}
