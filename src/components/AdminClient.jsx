"use client";

import { useActionState, useRef, useState } from "react";
import {
  Activity,
  Citrus,
  IndianRupee,
  LayoutGrid,
  PlusCircle,
  Repeat,
  Search,
  ShieldAlert,
  Trash2,
  Truck,
  Users,
} from "lucide-react";
import {
  createJuiceAction,
  deleteJuiceAction,
  updateDeliveryStatusAction,
  updateJuicePriceAction,
  updateSubscriptionStatusAction,
} from "@/actions/admin";
import SubscriptionStatus from "./SubscriptionStatus";
import styles from "./AdminClient.module.css";

const initialState = { success: false, error: null, message: null };

function getInitials(name = "U") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function AdminClient({ users, subscriptions, deliveries, juices }) {
  const [activeTab, setActiveTab] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [deliveryFilter, setDeliveryFilter] = useState("ALL");
  const sectionAnchorRef = useRef(null);

  function jumpToTab(tabId, filter = null) {
    setActiveTab(tabId);
    if (filter !== null) {
      setDeliveryFilter(filter);
    }
    setTimeout(() => {
      sectionAnchorRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 40);
  }

  const [delState, delAction] = useActionState(updateDeliveryStatusAction, initialState);
  const [subState, subAction] = useActionState(updateSubscriptionStatusAction, initialState);
  const [priceState, priceAction] = useActionState(updateJuicePriceAction, initialState);
  const [deleteJuiceState, deleteJuiceFormAction] = useActionState(
    deleteJuiceAction,
    initialState
  );
  const [createState, createAction, isCreating] = useActionState(
    createJuiceAction,
    initialState
  );

  const feedback =
    delState?.error ||
    subState?.error ||
    priceState?.error ||
    deleteJuiceState?.error ||
    createState?.error ||
    delState?.message ||
    subState?.message ||
    priceState?.message ||
    deleteJuiceState?.message ||
    createState?.message;

  const isError = Boolean(
    delState?.error ||
      subState?.error ||
      priceState?.error ||
      deleteJuiceState?.error ||
      createState?.error
  );

  const totalWalletBalance = users.reduce(
    (sum, u) => sum + (u.wallet?.balance || 0),
    0
  );
  const activeSubs = subscriptions.filter((s) => s.status === "Active");
  const pausedSubs = subscriptions.filter((s) => s.status === "Paused");
  const expiredSubs = subscriptions.filter((s) => s.status === "Expired");
  const activeSubRevenue = activeSubs.reduce((sum, s) => sum + s.price, 0);

  const deliveredCount = deliveries.filter((d) => d.status === "Delivered").length;
  const scheduledCount = deliveries.filter((d) => d.status === "Scheduled").length;
  const skippedCount = deliveries.filter((d) => d.status === "Skipped").length;
  const totalDeliveries = Math.max(deliveries.length, 1);
  const totalSubs = Math.max(subscriptions.length, 1);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredDeliveries = deliveries.filter((del) => {
    const matchesStatus =
      deliveryFilter === "ALL" || del.status === deliveryFilter;
    const matchesQuery =
      !normalizedQuery ||
      del.user?.name?.toLowerCase().includes(normalizedQuery) ||
      del.user?.email?.toLowerCase().includes(normalizedQuery) ||
      del.juice?.name?.toLowerCase().includes(normalizedQuery) ||
      String(del.id).includes(normalizedQuery);
    return matchesStatus && matchesQuery;
  });

  const tabs = [
    { id: "ALL", label: "Overview", icon: LayoutGrid },
    { id: "ORDERS", label: `Orders (${deliveries.length})`, icon: Truck },
    { id: "SUBS", label: `Subscriptions (${subscriptions.length})`, icon: Repeat },
    { id: "MENU", label: `Juice Menu (${juices.length})`, icon: Citrus },
    { id: "USERS", label: `Users (${users.length})`, icon: Users },
  ];

  const showSection = (id) => activeTab === "ALL" || activeTab === id;

  return (
    <div className={styles.wrap}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <div>
          <span className={styles.eyebrow}>
            <ShieldAlert size={14} />
            ROLE-BASED ACCESS CONTROL (ADMIN)
          </span>
          <h1 className={styles.heroTitle}>JuiceTech Admin Control Center</h1>
          <p className={styles.heroSub}>
            Real-time operations hub for managing customer deliveries, subscriptions,
            cold-pressed menu pricing, and wallet balances.
          </p>
        </div>

        <div className={styles.heroPill}>
          <div style={{ fontSize: "0.78rem", opacity: 0.85 }}>Active Plan Value</div>
          <div style={{ fontSize: "1.55rem", fontWeight: 800, color: "#ffd5a6" }}>
            ₹{activeSubRevenue.toLocaleString("en-IN")}
          </div>
          <div style={{ fontSize: "0.76rem", opacity: 0.85 }}>
            {activeSubs.length} active • {pausedSubs.length} paused
          </div>
        </div>
      </div>

      {feedback && (
        <div className={`alert ${isError ? "alert-error" : "alert-success"}`}>
          {feedback}
        </div>
      )}

      {/* KPI Grid */}
      <div className={styles.kpiGrid}>
        <button
          type="button"
          onClick={() => jumpToTab("USERS")}
          className={`card ${styles.kpiCard}`}
        >
          <div className={styles.kpiTop}>
            <span>Total Users</span>
            <span
              className={styles.kpiIcon}
              style={{ background: "var(--color-primary-light)", color: "var(--color-primary)" }}
            >
              <Users size={17} />
            </span>
          </div>
          <div className={styles.kpiValue}>{users.length}</div>
          <div className={styles.kpiSub}>
            {users.filter((u) => u.role === "CUSTOMER").length} customers •{" "}
            {users.filter((u) => u.role === "ADMIN").length} admins
          </div>
        </button>

        <button
          type="button"
          onClick={() => jumpToTab("SUBS")}
          className={`card ${styles.kpiCard}`}
        >
          <div className={styles.kpiTop}>
            <span>Active Subscriptions</span>
            <span
              className={styles.kpiIcon}
              style={{ background: "var(--color-primary-light)", color: "var(--color-primary)" }}
            >
              <Repeat size={17} />
            </span>
          </div>
          <div className={styles.kpiValue}>{activeSubs.length}</div>
          <div className={styles.kpiSub}>
            {pausedSubs.length} paused • {expiredSubs.length} expired
          </div>
        </button>

        <button
          type="button"
          onClick={() => jumpToTab("ORDERS", "Scheduled")}
          className={`card ${styles.kpiCard}`}
        >
          <div className={styles.kpiTop}>
            <span>Pending Deliveries</span>
            <span
              className={styles.kpiIcon}
              style={{ background: "var(--color-accent-light)", color: "var(--color-accent-dark)" }}
            >
              <Truck size={17} />
            </span>
          </div>
          <div className={styles.kpiValue}>{scheduledCount}</div>
          <div className={styles.kpiSub}>
            {deliveredCount} delivered • {skippedCount} skipped
          </div>
        </button>

        <button
          type="button"
          onClick={() => jumpToTab("USERS")}
          className={`card ${styles.kpiCard}`}
        >
          <div className={styles.kpiTop}>
            <span>Total Wallet Pool</span>
            <span
              className={styles.kpiIcon}
              style={{ background: "var(--color-secondary)", color: "var(--color-primary-dark)" }}
            >
              <IndianRupee size={17} />
            </span>
          </div>
          <div className={styles.kpiValue} style={{ color: "var(--color-primary)" }}>
            ₹{totalWalletBalance.toLocaleString("en-IN")}
          </div>
          <div className={styles.kpiSub}>Across all customer wallets</div>
        </button>
      </div>

      {/* Operations Breakdown Bars */}
      <div className={styles.analyticsGrid}>
        <div className="card" style={{ padding: "20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <strong style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
              <Activity size={16} color="#2E7D32" />
              Delivery Fulfillment
            </strong>
            <span style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
              {deliveries.length} total orders
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFillGreen}
              style={{ width: `${(deliveredCount / totalDeliveries) * 100}%` }}
            />
            <div
              className={styles.progressFillOrange}
              style={{ width: `${(scheduledCount / totalDeliveries) * 100}%` }}
            />
            <div
              className={styles.progressFillGray}
              style={{ width: `${(skippedCount / totalDeliveries) * 100}%` }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "10px",
              fontSize: "0.8rem",
              color: "var(--color-text-muted)",
            }}
          >
            <span>Delivered: {deliveredCount}</span>
            <span>Scheduled: {scheduledCount}</span>
            <span>Skipped: {skippedCount}</span>
          </div>
        </div>

        <div className="card" style={{ padding: "20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <strong style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
              <Repeat size={16} color="#FF9F43" />
              Subscription Health
            </strong>
            <span style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
              {subscriptions.length} total plans
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFillGreen}
              style={{ width: `${(activeSubs.length / totalSubs) * 100}%` }}
            />
            <div
              className={styles.progressFillOrange}
              style={{ width: `${(pausedSubs.length / totalSubs) * 100}%` }}
            />
            <div
              className={styles.progressFillGray}
              style={{ width: `${(expiredSubs.length / totalSubs) * 100}%` }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "10px",
              fontSize: "0.8rem",
              color: "var(--color-text-muted)",
            }}
          >
            <span>Active: {activeSubs.length}</span>
            <span>Paused: {pausedSubs.length}</span>
            <span>Expired: {expiredSubs.length}</span>
          </div>
        </div>
      </div>

      {/* Interactive Section Tabs */}
      <div
        ref={sectionAnchorRef}
        className={styles.tabBar}
        role="tablist"
        aria-label="Admin sections"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ""}`}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Orders & Deliveries */}
      {showSection("ORDERS") && (
        <div className={`card ${styles.sectionCard}`}>
          <div className={styles.sectionHeader}>
            <h2 style={{ fontSize: "1.2rem" }}>
              Customer Orders &amp; Deliveries ({filteredDeliveries.length})
            </h2>

            <div className={styles.filterRow}>
              <div className={styles.searchWrap}>
                <Search size={15} className={styles.searchIcon} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search customer or juice..."
                  className={styles.searchInput}
                />
              </div>

              <select
                value={deliveryFilter}
                onChange={(e) => setDeliveryFilter(e.target.value)}
                className="form-select"
                style={{ width: "auto", padding: "7px 12px", fontSize: "0.85rem" }}
              >
                <option value="ALL">All Statuses</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Delivered">Delivered</option>
                <option value="Skipped">Skipped</option>
              </select>
            </div>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Juice</th>
                  <th>Date &amp; Slot</th>
                  <th>Status</th>
                  <th>Admin Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDeliveries.map((del) => (
                  <tr key={del.id}>
                    <td style={{ fontWeight: 700 }}>
                      #DEL-{String(del.id).padStart(4, "0")}
                    </td>
                    <td>
                      <div className={styles.userCell}>
                        <span className={styles.avatar}>
                          {getInitials(del.user?.name)}
                        </span>
                        <div>
                          <div style={{ fontWeight: 600 }}>{del.user?.name}</div>
                          <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                            {del.user?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontWeight: 600 }}>{del.juice?.name}</td>
                    <td style={{ color: "var(--color-text-muted)" }}>
                      {new Date(del.deliveryDate).toLocaleDateString("en-IN")} (
                      {del.deliveryTime})
                    </td>
                    <td>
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
                    <td>
                      <form
                        action={delAction}
                        style={{ display: "flex", gap: "6px", alignItems: "center" }}
                      >
                        <input type="hidden" name="deliveryId" value={del.id} />
                        <select
                          name="status"
                          defaultValue={del.status}
                          className="form-select"
                          style={{ padding: "6px 10px", fontSize: "0.84rem", width: "auto" }}
                        >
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
      )}

      {/* Subscriptions */}
      {showSection("SUBS") && (
        <div className={`card ${styles.sectionCard}`}>
          <div className={styles.sectionHeader}>
            <h2 style={{ fontSize: "1.2rem" }}>
              Customer Subscriptions ({subscriptions.length})
            </h2>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Plan</th>
                  <th>Period</th>
                  <th>Status</th>
                  <th>Admin Control</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((sub) => (
                  <tr key={sub.id}>
                    <td>
                      <div className={styles.userCell}>
                        <span className={styles.avatar}>
                          {getInitials(sub.user?.name)}
                        </span>
                        <div>
                          <div style={{ fontWeight: 600 }}>{sub.user?.name}</div>
                          <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                            {sub.user?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontWeight: 600 }}>
                      {sub.planName} (₹{sub.price}) • {sub.frequency}
                    </td>
                    <td style={{ color: "var(--color-text-muted)", fontSize: "0.84rem" }}>
                      {new Date(sub.startDate).toLocaleDateString("en-IN")} –{" "}
                      {new Date(sub.endDate).toLocaleDateString("en-IN")}
                    </td>
                    <td>
                      <SubscriptionStatus status={sub.status} />
                    </td>
                    <td>
                      <form
                        action={subAction}
                        style={{ display: "flex", gap: "6px", alignItems: "center" }}
                      >
                        <input type="hidden" name="subscriptionId" value={sub.id} />
                        <select
                          name="status"
                          defaultValue={sub.status}
                          className="form-select"
                          style={{ padding: "6px 10px", fontSize: "0.84rem", width: "auto" }}
                        >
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
      )}

      {/* Juice Menu & Pricing */}
      {showSection("MENU") && (
        <div className={`card ${styles.sectionCard}`}>
          <div className={styles.sectionHeader}>
            <h2 style={{ fontSize: "1.2rem" }}>
              Manage Juice Menu &amp; Pricing ({juices.length})
            </h2>
          </div>

          <div className={styles.juiceGrid}>
            {juices.map((juice) => (
              <div key={juice.id} className={styles.juiceItem}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>{juice.name}</strong>
                  <span className="badge badge-accent">{juice.category}</span>
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                  {juice.ingredients}
                </div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "auto" }}>
                  <form
                    action={priceAction}
                    style={{ display: "flex", gap: "8px", alignItems: "center", flex: 1 }}
                  >
                    <input type="hidden" name="juiceId" value={juice.id} />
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
                  </form>
                  <form action={deleteJuiceFormAction}>
                    <input type="hidden" name="juiceId" value={juice.id} />
                    <button
                      type="submit"
                      className="btn btn-danger btn-sm"
                      style={{ padding: "8px 10px" }}
                      title={`Delete ${juice.name}`}
                      aria-label={`Delete ${juice.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: "18px",
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-secondary)",
              border: "1px solid var(--color-border)",
            }}
          >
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
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Pomegranate Glow"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <input
                    name="category"
                    type="text"
                    required
                    placeholder="Antioxidant"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Price (₹)</label>
                  <input
                    name="price"
                    type="number"
                    min={20}
                    required
                    defaultValue={145}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Ingredients</label>
                  <input
                    name="ingredients"
                    type="text"
                    required
                    placeholder="Pomegranate, Mint, Lemon"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Bottle Style</label>
                  <select name="image" className="form-select">
                    <option value="/images/orange-sunrise.jpg">Citrus Bottle</option>
                    <option value="/images/green-detox.jpg">Green Detox Bottle</option>
                    <option value="/images/watermelon-splash.jpg">Watermelon Bottle</option>
                    <option value="/images/mango-bliss.jpg">Tropical Mango Bottle</option>
                    <option value="/images/pineapple-punch.jpg">Pineapple Bottle</option>
                    <option value="/images/abc-juice.jpg">Ruby ABC Bottle</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  name="description"
                  type="text"
                  required
                  placeholder="Ruby-red cold-pressed pomegranate juice..."
                  className="form-input"
                />
              </div>
              <button type="submit" disabled={isCreating} className="btn btn-primary btn-sm">
                <PlusCircle size={16} />
                {isCreating ? "Adding..." : "Add Juice"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Registered Users & Wallets */}
      {showSection("USERS") && (
        <div className={`card ${styles.sectionCard}`}>
          <div className={styles.sectionHeader}>
            <h2 style={{ fontSize: "1.2rem" }}>
              Registered Users &amp; Wallets ({users.length})
            </h2>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Wallet Balance</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div className={styles.userCell}>
                        <span className={styles.avatar}>{getInitials(u.name)}</span>
                        <span style={{ fontWeight: 600 }}>{u.name}</span>
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td>
                      <span
                        className={`badge ${
                          u.role === "ADMIN" ? "badge-active" : "badge-accent"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td style={{ fontWeight: 700, color: "var(--color-primary)" }}>
                      ₹{(u.wallet?.balance ?? 0).toLocaleString("en-IN")}
                    </td>
                    <td style={{ color: "var(--color-text-muted)", fontSize: "0.84rem" }}>
                      {u.address || "Not set"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
