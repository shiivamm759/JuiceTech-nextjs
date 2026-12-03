import { notFound } from "next/navigation";
import TicketConversationClient from "@/components/TicketConversationClient";
import { requireCustomer } from "@/lib/auth";
import { getSupportTicketByCode } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ticket Details",
};

export default async function CustomerTicketDetailPage({ params }) {
  const user = await requireCustomer();
  const { ticketId } = await params;

  const ticket = await getSupportTicketByCode(ticketId, user);
  if (!ticket) {
    notFound();
  }

  return (
    <TicketConversationClient
      ticket={ticket}
      backHref="/dashboard/helpdesk"
      isAdmin={false}
    />
  );
}
