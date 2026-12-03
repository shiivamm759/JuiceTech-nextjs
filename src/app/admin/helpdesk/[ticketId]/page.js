import { notFound } from "next/navigation";
import AdminTicketControls from "@/components/AdminTicketControls";
import TicketConversationClient from "@/components/TicketConversationClient";
import { requireAdmin } from "@/lib/auth";
import { getSupportTicketByCode } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Manage Support Ticket",
};

export default async function AdminTicketDetailPage({ params }) {
  const admin = await requireAdmin();
  const { ticketId } = await params;

  const ticket = await getSupportTicketByCode(ticketId, admin);
  if (!ticket) {
    notFound();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <AdminTicketControls ticket={ticket} />
      <TicketConversationClient
        ticket={ticket}
        backHref="/admin/helpdesk"
        isAdmin={true}
      />
    </div>
  );
}
