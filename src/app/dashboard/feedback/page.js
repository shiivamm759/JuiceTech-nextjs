import CustomerFeedbackClient from "@/components/CustomerFeedbackClient";
import { requireCustomer } from "@/lib/auth";
import { getCustomerFeedbacks, getUserDeliveries } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Customer Feedback",
};

export default async function FeedbackPage() {
  const user = await requireCustomer();
  const [feedbacks, deliveries] = await Promise.all([
    getCustomerFeedbacks(user.id),
    getUserDeliveries(user.id),
  ]);

  return <CustomerFeedbackClient feedbacks={feedbacks} deliveries={deliveries} />;
}
