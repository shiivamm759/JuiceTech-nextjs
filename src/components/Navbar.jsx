"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Citrus, Menu, X } from "lucide-react";
import { logoutAction } from "@/actions/auth";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navbar.module.css";

export default function Navbar({ user }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/juices", label: "Juice Menu" },
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/#plans", label: "Plans" },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>
            <Citrus size={18} />
          </span>
          <span>JuiceTech</span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          {navItems.map((item) => {
            const active = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          {user ? (
            <>
              <Link
                href={user.role === "ADMIN" ? "/dashboard/admin" : "/dashboard"}
                className="btn btn-primary btn-sm"
              >
                {user.role === "ADMIN" ? "Admin Panel" : "Dashboard"}
              </Link>
              <form action={logoutAction}>
                <button type="submit" className="btn btn-ghost btn-sm">
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className={`${styles.mobileMenu} ${styles.mobileMenuOpen}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <hr style={{ border: "none", borderTop: "1px solid var(--color-border)" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--color-text-muted)" }}>
              Theme
            </span>
            <ThemeToggle />
          </div>
          {user ? (
            <>
              <Link
                href={user.role === "ADMIN" ? "/dashboard/admin" : "/dashboard"}
                className="btn btn-primary btn-sm"
                onClick={() => setOpen(false)}
              >
                {user.role === "ADMIN" ? "Admin Panel" : "Dashboard"}
              </Link>
              <form action={logoutAction}>
                <button type="submit" className="btn btn-ghost btn-sm" style={{ width: "100%" }}>
                  Logout
                </button>
              </form>
            </>
          ) : (
            <div style={{ display: "flex", gap: "10px" }}>
              <Link
                href="/login"
                className="btn btn-ghost btn-sm"
                style={{ flex: 1 }}
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={() => setOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
