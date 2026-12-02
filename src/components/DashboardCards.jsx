import { CheckCircle2, Clock, IndianRupee, ShieldCheck } from "lucide-react";
import SubscriptionStatus from "./SubscriptionStatus";

export default function DashboardCards({ stats }) {
  const items = [
    {
      label: "Deliveries Completed",
      value: stats.completedDeliveries,
      icon: CheckCircle2,
      color: "var(--color-primary)",
      bg: "var(--color-primary-light)",
    },
    {
      label: "Remaining Deliveries",
      value: stats.remainingDeliveries,
      icon: Clock,
      color: "var(--color-accent-dark)",
      bg: "var(--color-accent-light)",
    },
    {
      label: "Total Amount Spent",
      value: `₹${Number(stats.totalSpent || 0).toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "var(--color-primary-dark)",
      bg: "var(--color-secondary)",
    },
    {
      label: "Subscription Status",
      value: <SubscriptionStatus status={stats.subscriptionStatus} />,
      icon: ShieldCheck,
      color: "var(--color-primary)",
      bg: "var(--color-primary-light)",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
        gap: "16px",
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="card"
            style={{
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: "0.86rem",
                  color: "var(--color-text-muted)",
                  fontWeight: 600,
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor: item.bg,
                  color: item.color,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={18} />
              </span>
            </div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>
              {item.value}
            </div>
          </div>
        );
      })}
    </div>
  );
}
