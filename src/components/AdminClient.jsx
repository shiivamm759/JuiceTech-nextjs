"use client";

import { useActionState } from "react";
import { PlusCircle, ShieldAlert, Truck, Users, Repeat, Citrus } from "lucide-react";
import {
  createJuiceAction,
  updateDeliveryStatusAction,
  updateJuicePriceAction,
  updateSubscriptionStatusAction,
} from "@/actions/admin";
import SubscriptionStatus from "./SubscriptionStatus";

const initialState = { success: false, error: null, message: null };

export default function AdminClient({ users, subscriptions, deliveries, juices }) {
  const [delState, delAction] = useActionState(updateDeliveryStatusAction, initialState);
  const [subState, subAction] = useActionState(updateSubscriptionStatusAction, initialState);
  const [priceState, priceAction] = useActionState(updateJuicePriceAction, initialState);
  const [createState, createAction, isCreating] = useActionState(
    createJuiceAction,
    initialState
  );

  const feedback =
    delState?.error ||
    subState?.error ||
    priceState?.error ||
    createState?.error ||
    delState?.message ||
    subState?.message ||
    priceState?.message ||
    createState?.message;

  const isError = Boolean(
    delState?.error || subState?.error || priceState?.error || createState?.error
  );

  const totalWalletBalance = users.reduce(
    (sum, u) => sum + (u.wallet?.balance || 0),
    0
  );
  const activeSubsCount = subscriptions.filter((s) => s.status === "Active").length;
  const scheduledCount = deliveries.filter((d) => d.status === "Scheduled").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      <div
        className="card"
        style={{
          padding: "24px",
          background: "linear-gradient(135deg, #1b4d20 0%, #2e7d32 100%)",
          color: "#ffffff",
          border: "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          <ShieldAlert size={20} color="#FF9F43" />
          <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ffd5a6" }}>
            ROLE-BASED ACCESS CONTROL (ADMIN)
          </span>
        </div>
        <h1 style={{ fontSize: "1.65rem", marginBottom: "4px" }}>
          JuiceTech Admin Control Center
        </h1>
        <p style={{ opacity: 0.9, fontSize: "0.94rem" }}>
          Manage customer deliveries, subscription statuses, juice menu pricing,
          and user wallets in real time.
        </p>
      </div>

      {feedback && (
        <div className={`alert ${isError ? "alert-error" : "alert-success"}`}>
          {feedback}
        </div>
      )}

      {/* Admin KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "16px",
        }}
      >
        <div className="card" style={{ padding: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-text-muted)", fontSize: "0.85rem", fontWeight: 600 }}>
            <span>Total Users</span>
            <Users size={17} color="#2E7D32" />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, marginTop: "8px" }}>
            {users.length}
          </div>
        </div>

        <div className="card" style={{ padding: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-text-muted)", fontSize: "0.85rem", fontWeight: 600 }}>
            <span>Active Subscriptions</span>
            <Repeat size={17} color="#2E7D32" />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, marginTop: "8px" }}>
            {activeSubsCount}
          </div>
        </div>

        <div className="card" style={{ padding: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-text-muted)", fontSize: "0.85rem", fontWeight: 600 }}>
            <span>Pending Deliveries</span>
            <Truck size={17} color="#FF9F43" />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, marginTop: "8px" }}>
            {scheduledCount}
          </div>
        </div>

        <div className="card" style={{ padding: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-text-muted)", fontSize: "0.85rem", fontWeight: 600 }}>
            <span>Total Wallet Pool</span>
            <Citrus size={17} color="#2E7D32" />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, marginTop: "8px", color: "var(--color-primary)" }}>
            ₹{totalWalletBalance.toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      {/* Manage Deliveries / Orders */}
      <div className="card" style={{ padding: "22px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          Customer Orders & Deliveries ({deliveries.length})
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1.5px solid var(--color-border)", color: "var(--color-text-muted)", fontSize: "0.8rem", textTransform: "uppercase" }}>
                <th style={{ padding: "10px 8px" }}>Order ID</th>
                <th style={{ padding: "10px 8px" }}>Customer</th>
                <th style={{ padding: "10px 8px" }}>Juice</th>
                <th style={{ padding: "10px 8px" }}>Date & Slot</th>
                <th style={{ padding: "10px 8px" }}>Status</th>
                <th style={{ padding: "10px 8px" }}>Admin Action</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.map((del) => (
                <tr key={del.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                  <td style={{ padding: "10px 8px", fontWeight: 700 }}>
                    #DEL-{String(del.id).padStart(4, "0")}
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    <div style={{ fontWeight: 600 }}>{del.user?.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                      {del.user?.email}
                    </div>
                  </td>
                  <td style={{ padding: "10px 8px", fontWeight: 600 }}>
                    {del.juice?.name}
                  </td>
                  <td style={{ padding: "10px 8px", color: "var(--color-text-muted)" }}>
                    {new Date(del.deliveryDate).toLocaleDateString("en-IN")} ({del.deliveryTime})
                  </td>
                  <td style={{ padding: "10px 8px" }}>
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
                  <td style={{ padding: "10px 8px" }}>
                    <form action={delAction} style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                      <input type="hidden" name="deliveryId" value={del.id} />
                      <select name="status" defaultValue={del.status} className="form-select" style={{ padding: "6px 10px", fontSize: "0.84rem", width: "auto" }}>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Skipped">Skipped</option>
                      </select>
                      <button type="submit" className="btn btn-primary btn-sm">
                        Save
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manage Subscriptions */}
      <div className="card" style={{ padding: "22px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          Customer Subscriptions ({subscriptions.length})
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1.5px solid var(--color-border)", color: "var(--color-text-muted)", fontSize: "0.8rem", textTransform: "uppercase" }}>
                <th style={{ padding: "10px 8px" }}>Customer</th>
                <th style={{ padding: "10px 8px" }}>Plan</th>
                <th style={{ padding: "10px 8px" }}>Period</th>
                <th style={{ padding: "10px 8px" }}>Status</th>
                <th style={{ padding: "10px 8px" }}>Admin Control</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((sub) => (
                <tr key={sub.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                  <td style={{ padding: "10px 8px" }}>
                    <div style={{ fontWeight: 600 }}>{sub.user?.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                      {sub.user?.email}
                    </div>
                  </td>
                  <td style={{ padding: "10px 8px", fontWeight: 600 }}>
                    {sub.planName} (₹{sub.price}) • {sub.frequency}
                  </td>
                  <td style={{ padding: "10px 8px", color: "var(--color-text-muted)", fontSize: "0.84rem" }}>
                    {new Date(sub.startDate).toLocaleDateString("en-IN")} –{" "}
                    {new Date(sub.endDate).toLocaleDateString("en-IN")}
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    <SubscriptionStatus status={sub.status} />
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    <form action={subAction} style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                      <input type="hidden" name="subscriptionId" value={sub.id} />
                      <select name="status" defaultValue={sub.status} className="form-select" style={{ padding: "6px 10px", fontSize: "0.84rem", width: "auto" }}>
                        <option value="Active">Active</option>
                        <option value="Paused">Paused</option>
                        <option value="Expired">Expired</option>
                      </select>
                      <button type="submit" className="btn btn-primary btn-sm">
                        Update
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manage Juice Menu & Pricing */}
      <div className="card" style={{ padding: "22px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          Manage Juice Menu & Pricing ({juices.length})
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "12px",
            marginBottom: "22px",
          }}
        >
          {juices.map((juice) => (
            <form
              key={juice.id}
              action={priceAction}
              style={{
                padding: "14px",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--color-secondary)",
                border: "1px solid var(--color-border)",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <input type="hidden" name="juiceId" value={juice.id} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>{juice.name}</strong>
                <span className="badge badge-accent">{juice.category}</span>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input
                  type="number"
                  name="price"
                  min={20}
                  defaultValue={juice.price}
                  className="form-input"
                  style={{ padding: "7px 10px" }}
                />
                <button type="submit" className="btn btn-outline btn-sm">
                  Set ₹
                </button>
              </div>
            </form>
          ))}
        </div>

        <h3 style={{ fontSize: "1.05rem", marginBottom: "12px" }}>
          Add New Juice to Menu
        </h3>
        <form action={createAction}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "12px",
            }}
          >
            <div className="form-group">
              <label className="form-label">Juice Name</label>
              <input name="name" type="text" required placeholder="Pomegranate Glow" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <input name="category" type="text" required placeholder="Antioxidant" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input name="price" type="number" min={20} required defaultValue={145} className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Ingredients</label>
              <input name="ingredients" type="text" required placeholder="Pomegranate, Mint, Lemon" className="form-input" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input name="description" type="text" required placeholder="Ruby-red cold-pressed pomegranate juice..." className="form-input" />
          </div>
          <button type="submit" disabled={isCreating} className="btn btn-primary btn-sm">
            <PlusCircle size={16} />
            {isCreating ? "Adding..." : "Add Juice"}
          </button>
        </form>
      </div>

      {/* Customers & Wallets */}
      <div className="card" style={{ padding: "22px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          Registered Users & Wallets ({users.length})
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1.5px solid var(--color-border)", color: "var(--color-text-muted)", fontSize: "0.8rem", textTransform: "uppercase" }}>
                <th style={{ padding: "10px 8px" }}>Name</th>
                <th style={{ padding: "10px 8px" }}>Email</th>
                <th style={{ padding: "10px 8px" }}>Role</th>
                <th style={{ padding: "10px 8px" }}>Wallet Balance</th>
                <th style={{ padding: "10px 8px" }}>Address</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                  <td style={{ padding: "10px 8px", fontWeight: 600 }}>{u.name}</td>
                  <td style={{ padding: "10px 8px" }}>{u.email}</td>
                  <td style={{ padding: "10px 8px" }}>
                    <span className={`badge ${u.role === "ADMIN" ? "badge-active" : "badge-accent"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: "10px 8px", fontWeight: 700, color: "var(--color-primary)" }}>
                    ₹{(u.wallet?.balance ?? 0).toLocaleString("en-IN")}
                  </td>
                  <td style={{ padding: "10px 8px", color: "var(--color-text-muted)", fontSize: "0.84rem" }}>
                    {u.address || "Not set"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
