import SubscriptionClient from "@/components/SubscriptionClient";
import { requireCustomer } from "@/lib/auth";
import { SUBSCRIPTION_PLANS } from "@/lib/fallbackData";
import { getActiveSubscription, getUserWallet } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Subscription Management",
};

export default async function SubscriptionPage() {
  const user = await requireCustomer();
  const [subscription, wallet] = await Promise.all([
    getActiveSubscription(user.id),
    getUserWallet(user.id),
  ]);

  return (
    <SubscriptionClient
      subscription={subscription}
      plans={SUBSCRIPTION_PLANS}
      walletBalance={wallet.balance}
    />
  );
}
