import ProfileClient from "@/components/ProfileClient";
import { requireCustomer } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Customer Profile",
};

export default async function ProfilePage() {
  const user = await requireCustomer();
  return <ProfileClient user={user} />;
}
