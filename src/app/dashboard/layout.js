import AdminShell from "@/components/AdminShell";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { requireUser } from "@/lib/auth";
import styles from "./dashboard.module.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardLayout({ children }) {
  const user = await requireUser();

  if (user.role === "ADMIN") {
    return <AdminShell user={user}>{children}</AdminShell>;
  }

  return (
    <>
      <Navbar user={user} />
      <div className={styles.shell}>
        <Sidebar user={user} />
        <main className={styles.content}>{children}</main>
      </div>
    </>
  );
}
