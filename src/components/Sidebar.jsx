"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  LifeBuoy,
  MessageSquareHeart,
  PackageCheck,
  Repeat,
  ShieldCheck,
  User,
  LogOut,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";
import styles from "./Sidebar.module.css";

const customerLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/planner", label: "Juice Planner", icon: CalendarDays },
  { href: "/dashboard/subscription", label: "Subscription", icon: Repeat },
  { href: "/dashboard/wallet", label: "Digital Wallet", icon: CreditCard },
  { href: "/dashboard/deliveries", label: "Deliveries", icon: PackageCheck },
  { href: "/dashboard/helpdesk", label: "Helpdesk", icon: LifeBuoy },
  { href: "/dashboard/feedback", label: "Feedback", icon: MessageSquareHeart },
  { href: "/dashboard/profile", label: "Profile", icon: User },
];

const adminLinks = [
  { href: "/dashboard/admin", label: "Admin Control", icon: ShieldCheck },
];

export default function Sidebar({ user }) {
  const pathname = usePathname();
  const links = user?.role === "ADMIN" ? adminLinks : customerLinks;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.userBox}>
        <div className={styles.userName}>{user?.name || "Customer"}</div>
        <div className={styles.userRole}>{user?.role || "CUSTOMER"}</div>
      </div>

      <nav className={styles.navList} aria-label="Dashboard navigation">
        {links.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.link} ${active ? styles.linkActive : ""}`}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <form action={logoutAction} style={{ marginTop: "10px" }}>
        <button
          type="submit"
          className="btn btn-ghost btn-sm"
          style={{ width: "100%", justifyContent: "flex-start" }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </form>
    </aside>
  );
}
