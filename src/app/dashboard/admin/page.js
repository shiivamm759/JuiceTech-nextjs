import AdminClient from "@/components/AdminClient";
import { requireAdmin } from "@/lib/auth";
import { getAdminDashboardData } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Control Center",
};

export default async function AdminPage() {
  await requireAdmin();

  const data = await getAdminDashboardData();

  return (
    <AdminClient
      users={data.users}
      subscriptions={data.subscriptions}
      deliveries={data.deliveries}
      juices={data.juices}
    />
  );
}
