import { ProfileForm } from "@/components/profile-form";
import { requireUser } from "@/lib/auth";
import { getSeller } from "@/lib/trips";

export default async function ProfilePage() {
  const userId = await requireUser();
  const seller = await getSeller(userId);
  return (
    <div className="wrap page narrow">
      <h1>Business details</h1>
      <p className="lead">These appear on your packages, so travellers know who they&apos;re buying from.{seller && " If you change them, your packages come off the site until we've checked them again."}</p>
      <ProfileForm seller={seller} />
    </div>
  );
}
