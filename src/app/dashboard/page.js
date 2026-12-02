import Link from "next/link";
import { CalendarDays, CreditCard, PauseCircle, Repeat } from "lucide-react";
import DashboardCards from "@/components/DashboardCards";
import SubscriptionStatus from "@/components/SubscriptionStatus";
import TransactionTable from "@/components/TransactionTable";
import WalletBalance from "@/components/WalletBalance";
import { requireCustomer } from "@/lib/auth";
import { getDashboardData } from "@/lib/services";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireCustomer();
  const data = await getDashboardData(user.id);
  const { subscription, wallet, deliveries, stats, upcomingPlan } = data;

  const recentTransactions = wallet.transactions.slice(0, 5);
  const recentDeliveries = deliveries.slice(0, 5);

  return (
    <>
      {/* Welcome & Quick Overview */}
      <div
        className="card"
        style={{
          padding: "24px",
          background: "linear-gradient(135deg, #fff9ed 0%, #ffffff 100%)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "1.65rem", marginBottom: "6px" }}>
            Welcome back, {user.name}!
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
            {subscription ? (
              <>
                Current Plan: <strong>{subscription.planName}</strong> (
                {subscription.frequency}) •{" "}
                <SubscriptionStatus status={subscription.status} />
              </>
            ) : (
              "You do not have an active subscription yet. Choose a plan to start daily deliveries."
            )}
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <Link href="/dashboard/planner" className="btn btn-primary btn-sm">
            <CalendarDays size={16} />
            Plan My Juice
          </Link>
          <Link href="/dashboard/subscription" className="btn btn-outline btn-sm">
            <PauseCircle size={16} />
            {subscription?.status === "Paused" ? "Resume Plan" : "Pause Subscription"}
          </Link>
          <Link href="/dashboard/wallet" className="btn btn-accent btn-sm">
            <CreditCard size={16} />
            Recharge Wallet
          </Link>
        </div>
      </div>

      {/* KPI Statistics */}
      <DashboardCards stats={stats} />

      {/* Next Delivery & Wallet Balance */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "18px",
        }}
      >
        <div className="card" style={{ padding: "22px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "14px",
            }}
          >
            <h2 style={{ fontSize: "1.1rem" }}>Next Scheduled Juice</h2>
            <Link
              href="/dashboard/subscription"
              style={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--color-primary)",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Repeat size={14} /> View Subscription
            </Link>
          </div>

          {upcomingPlan ? (
            <div
              style={{
                padding: "14px",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--color-secondary)",
                border: "1px solid var(--color-border)",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: "1.05rem", marginBottom: "4px" }}>
                {upcomingPlan.juice.name}
              </div>
              <div style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
                Delivery Date:{" "}
                <strong>
                  {new Date(upcomingPlan.deliveryDate).toLocaleDateString("en-IN", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </strong>
              </div>
              <div style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
                Slot: <strong>{upcomingPlan.deliveryTime}</strong> • Frequency:{" "}
                <strong>{upcomingPlan.frequency}</strong>
              </div>
            </div>
          ) : (
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
              No juice scheduled yet.{" "}
              <Link
                href="/dashboard/planner"
                style={{ color: "var(--color-primary)", fontWeight: 700 }}
              >
                Open Juice Planner
              </Link>
            </p>
          )}
        </div>

        <WalletBalance balance={wallet.balance} />
      </div>

      {/* Recent Deliveries */}
      <div className="card" style={{ padding: "22px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <h2 style={{ fontSize: "1.1rem" }}>Recent Deliveries</h2>
          <Link
            href="/dashboard/deliveries"
            style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--color-primary)" }}
          >
            View All
          </Link>
        </div>

        {recentDeliveries.length === 0 ? (
          <p style={{ color: "var(--color-text-muted)" }}>No deliveries recorded yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
              <thead>
                <tr
                  style={{
                    textAlign: "left",
                    borderBottom: "1.5px solid var(--color-border)",
                    color: "var(--color-text-muted)",
                    fontSize: "0.82rem",
                    textTransform: "uppercase",
                  }}
                >
                  <th style={{ padding: "10px 8px" }}>Juice</th>
                  <th style={{ padding: "10px 8px" }}>Delivery Date</th>
                  <th style={{ padding: "10px 8px" }}>Slot</th>
                  <th style={{ padding: "10px 8px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentDeliveries.map((del) => (
                  <tr
                    key={del.id}
                    style={{ borderBottom: "1px solid var(--color-border)" }}
                  >
                    <td style={{ padding: "11px 8px", fontWeight: 600 }}>
                      {del.juice?.name || "Fresh Juice"}
                    </td>
                    <td style={{ padding: "11px 8px", color: "var(--color-text-muted)" }}>
                      {new Date(del.deliveryDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td style={{ padding: "11px 8px" }}>{del.deliveryTime}</td>
                    <td style={{ padding: "11px 8px" }}>
                      <span
                        className={`badge ${
                          del.status === "Delivered"
                            ? "badge-active"
                            : del.status === "Scheduled"
                            ? "badge-accent"
                            : "badge-paused"
                        }`}
                      >
                        {del.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Wallet Transactions */}
      <div className="card" style={{ padding: "22px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <h2 style={{ fontSize: "1.1rem" }}>Recent Wallet Activity</h2>
          <Link
            href="/dashboard/wallet"
            style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--color-primary)" }}
          >
            Full Ledger
          </Link>
        </div>
        <TransactionTable transactions={recentTransactions} />
      </div>
    </>
  );
}
