import WalletClient from "@/components/WalletClient";
import { requireCustomer } from "@/lib/auth";
import { getUserWallet } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Digital Wallet",
};

export default async function WalletPage() {
  const user = await requireCustomer();
  const wallet = await getUserWallet(user.id);

  return <WalletClient wallet={wallet} />;
}
