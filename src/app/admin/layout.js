import AdminShell from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin | JuiceTech",
};

export default async function AdminLayout({ children }) {
  const user = await requireAdmin();
  return <AdminShell user={user}>{children}</AdminShell>;
}
