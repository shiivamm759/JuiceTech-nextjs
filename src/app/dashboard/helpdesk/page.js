import CustomerHelpdeskClient from "@/components/CustomerHelpdeskClient";
import { requireCustomer } from "@/lib/auth";
import { getCustomerSupportTickets, getUserDeliveries } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Helpdesk & Support",
};

export default async function HelpdeskPage() {
  const user = await requireCustomer();
  const [tickets, deliveries] = await Promise.all([
    getCustomerSupportTickets(user.id),
    getUserDeliveries(user.id),
  ]);

  return <CustomerHelpdeskClient tickets={tickets} deliveries={deliveries} />;
}
