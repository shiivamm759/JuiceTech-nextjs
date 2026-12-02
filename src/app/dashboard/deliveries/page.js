import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { requireCustomer } from "@/lib/auth";
import { getUserDeliveries } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Delivery History",
};

export default async function DeliveriesPage() {
  const user = await requireCustomer();
  const deliveries = await getUserDeliveries(user.id);

  return (
    <div className="card" style={{ padding: "24px" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          marginBottom: "18px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "1.55rem", marginBottom: "4px" }}>
            Delivery History
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
            Track your completed and upcoming cold-pressed juice deliveries.
          </p>
        </div>
        <Link href="/dashboard/planner" className="btn btn-primary btn-sm">
          <CalendarPlus size={16} />
          Schedule Delivery
        </Link>
      </div>

      {deliveries.length === 0 ? (
        <p style={{ color: "var(--color-text-muted)" }}>
          No deliveries found yet. Schedule one from the Juice Planner!
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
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
                <th style={{ padding: "10px 8px" }}>Delivery ID</th>
                <th style={{ padding: "10px 8px" }}>Juice</th>
                <th style={{ padding: "10px 8px" }}>Date</th>
                <th style={{ padding: "10px 8px" }}>Time Slot</th>
                <th style={{ padding: "10px 8px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.map((item) => (
                <tr
                  key={item.id}
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <td style={{ padding: "12px 8px", fontWeight: 600 }}>
                    #DEL-{String(item.id).padStart(4, "0")}
                  </td>
                  <td style={{ padding: "12px 8px", fontWeight: 600 }}>
                    {item.juice?.name || "Fresh Juice"}
                  </td>
                  <td style={{ padding: "12px 8px", color: "var(--color-text-muted)" }}>
                    {new Date(item.deliveryDate).toLocaleDateString("en-IN", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td style={{ padding: "12px 8px" }}>{item.deliveryTime}</td>
                  <td style={{ padding: "12px 8px" }}>
                    <span
                      className={`badge ${
                        item.status === "Delivered"
                          ? "badge-active"
                          : item.status === "Scheduled"
                          ? "badge-accent"
                          : "badge-paused"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
