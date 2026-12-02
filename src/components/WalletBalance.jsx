import Link from "next/link";
import { Wallet, ArrowUpRight } from "lucide-react";

export default function WalletBalance({ balance, showAction = true }) {
  return (
    <div
      className="card"
      style={{
        padding: "22px",
        background: "linear-gradient(135deg, #2e7d32 0%, #1f5c23 100%)",
        color: "#ffffff",
        border: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "12px",
        }}
      >
        <span style={{ fontSize: "0.9rem", opacity: 0.9, fontWeight: 600 }}>
          JuiceTech Digital Wallet
        </span>
        <Wallet size={20} color="#FF9F43" />
      </div>

      <div style={{ fontSize: "2.1rem", fontWeight: 800, marginBottom: "6px" }}>
        ₹{Number(balance || 0).toLocaleString("en-IN")}
      </div>
      <p style={{ fontSize: "0.84rem", opacity: 0.85, marginBottom: showAction ? "16px" : 0 }}>
        Available balance for subscriptions & add-ons
      </p>

      {showAction && (
        <Link
          href="/dashboard/wallet"
          className="btn btn-accent btn-sm"
          style={{ width: "fit-content" }}
        >
          Add Money <ArrowUpRight size={15} />
        </Link>
      )}
    </div>
  );
}
