import Link from "next/link";
import { instagramUrl } from "@/lib/site";
import type { Seller } from "@/lib/types";

export function SellerDetails({ seller }: { seller: Seller }) {
  return (
    <div className="seller">
      <strong>Sold by <Link href={`/sellers/${seller.instagram}`}>{seller.name}</Link></strong>
      <p>{seller.town}, UK</p>
      <p><a href={instagramUrl(seller.instagram)} target="_blank" rel="noopener">@{seller.instagram}</a></p>
      {seller.atol && <p>ATOL number given by seller: {seller.atol}. <a href="https://www.caa.co.uk/atol-protection/" target="_blank" rel="noopener">Check it with the CAA</a></p>}
    </div>
  );
}
