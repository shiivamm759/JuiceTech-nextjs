import AdminHelpdeskClient from "@/components/AdminHelpdeskClient";
import { requireAdmin } from "@/lib/auth";
import { getAllSupportTicketsForAdmin } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Helpdesk",
};

export default async function AdminHelpdeskPage() {
  await requireAdmin();
  const tickets = await getAllSupportTicketsForAdmin();
  return <AdminHelpdeskClient tickets={tickets} />;
}
