import Link from "next/link";
import {
  Citrus,
  ExternalLink,
  LayoutGrid,
  LifeBuoy,
  LogOut,
  MessageSquareHeart,
  ShieldCheck,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";
import ThemeToggle from "./ThemeToggle";

export default function AdminShell({ user, children }) {
  return (
    <div style={{ minHeight: "100vh" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "linear-gradient(90deg, #102a13 0%, #1b4d20 100%)",
          color: "#ffffff",
          borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 8px 24px rgba(16, 42, 19, 0.2)",
        }}
      >
        <div
          style={{
            maxWidth: "1360px",
            margin: "0 auto",
            padding: "0 20px",
            minHeight: "60px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
            <Link
              href="/dashboard/admin"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.15rem",
                color: "#ffffff",
              }}
            >
              <Citrus size={20} color="#FF9F43" />
              <span>JuiceTech</span>
            </Link>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                padding: "4px 10px",
                borderRadius: "9999px",
                background: "rgba(255, 159, 67, 0.18)",
                border: "1px solid rgba(255, 159, 67, 0.4)",
                color: "#ffd5a6",
                fontSize: "0.75rem",
                fontWeight: 700,
              }}
            >
              <ShieldCheck size={13} />
              ADMIN
            </span>

            <nav
              aria-label="Admin navigation"
              style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}
            >
              <Link
                href="/dashboard/admin"
                className="btn btn-sm"
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                }}
              >
                <LayoutGrid size={14} />
                Control Center
              </Link>
              <Link
                href="/admin/helpdesk"
                className="btn btn-sm"
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                }}
              >
                <LifeBuoy size={14} />
                Helpdesk
              </Link>
              <Link
                href="/admin/feedback"
                className="btn btn-sm"
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                }}
              >
                <MessageSquareHeart size={14} />
                Feedback
              </Link>
            </nav>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <ThemeToggle compact />
            <span
              style={{
                fontSize: "0.85rem",
                color: "rgba(255, 255, 255, 0.85)",
                fontWeight: 600,
              }}
            >
              {user.name}
            </span>
            <Link
              href="/"
              className="btn btn-sm"
              style={{
                background: "rgba(255, 255, 255, 0.12)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.22)",
              }}
            >
              <ExternalLink size={14} />
              Storefront
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="btn btn-sm"
                style={{
                  background: "#ff9f43",
                  color: "#1c241d",
                  fontWeight: 700,
                }}
              >
                <LogOut size={14} />
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      <main
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "24px 20px 64px",
        }}
      >
        {children}
      </main>
    </div>
  );
}
