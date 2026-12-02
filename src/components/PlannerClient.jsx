"use client";

import { useActionState, useOptimistic, useState } from "react";
import { CalendarPlus, PlusCircle, Trash2 } from "lucide-react";
import {
  addCustomJuiceMenuAction,
  addJuicePlanAction,
  removeJuicePlanAction,
} from "@/actions/planner";

const initialState = { success: false, error: null, message: null };
const initialMenuState = { success: false, error: null, message: null };

function getMultiplier(frequency) {
  if (frequency === "Daily") return 7;
  if (frequency === "Weekdays") return 5;
  return 4; // Alternate Days
}

export default function PlannerClient({ juices, initialPlans, preselectedJuiceId }) {
  const defaultJuiceId = preselectedJuiceId
    ? String(preselectedJuiceId)
    : String(juices[0]?.id || "");

  const [selectedJuiceId, setSelectedJuiceId] = useState(defaultJuiceId);
  const [frequency, setFrequency] = useState("Daily");
  const [deliveryTime, setDeliveryTime] = useState("Morning");
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });

  const [showAddMenu, setShowAddMenu] = useState(false);
  const [state, formAction, isPending] = useActionState(addJuicePlanAction, initialState);
  const [menuState, menuFormAction, isAddingMenu] = useActionState(
    addCustomJuiceMenuAction,
    initialMenuState
  );

  // React 19 Optimistic UI Updates for removing planned items instantly
  const [optimisticPlans, removeOptimisticPlan] = useOptimistic(
    initialPlans,
    (currentPlans, removedId) => currentPlans.filter((p) => p.id !== removedId)
  );

  const selectedJuice =
    juices.find((j) => String(j.id) === String(selectedJuiceId)) || juices[0];

  const weeklyEstimate = selectedJuice
    ? selectedJuice.price * getMultiplier(frequency)
    : 0;

  async function handleRemove(planId) {
    removeOptimisticPlan(planId);
    await removeJuicePlanAction(planId);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      <div className="card" style={{ padding: "24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "6px",
          }}
        >
          <h1 style={{ fontSize: "1.55rem" }}>Juice Planner</h1>
          <button
            type="button"
            onClick={() => setShowAddMenu((prev) => !prev)}
            className="btn btn-outline btn-sm"
          >
            <PlusCircle size={16} />
            {showAddMenu ? "Close Add Menu" : "Add New Juice to Menu"}
          </button>
        </div>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "20px" }}>
          Schedule your daily cold-pressed juices, choose your delivery slot, and
          preview your weekly cost estimate.
        </p>

        {showAddMenu && (
          <div
            style={{
              marginBottom: "22px",
              padding: "18px",
              borderRadius: "var(--radius-sm)",
              backgroundColor: "rgba(255, 249, 237, 0.9)",
              border: "1px solid var(--color-border)",
            }}
          >
            <h2 style={{ fontSize: "1.1rem", marginBottom: "12px" }}>
              Add New Juice Menu Item
            </h2>
            {menuState?.error && (
              <div className="alert alert-error">{menuState.error}</div>
            )}
            {menuState?.success && menuState?.message && (
              <div className="alert alert-success">{menuState.message}</div>
            )}
            <form action={menuFormAction}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                  gap: "12px",
                }}
              >
                <div className="form-group">
                  <label htmlFor="menu-name" className="form-label">
                    Juice Name
                  </label>
                  <input
                    id="menu-name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Pomegranate Glow"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="menu-category" className="form-label">
                    Category
                  </label>
                  <input
                    id="menu-category"
                    name="category"
                    type="text"
                    required
                    defaultValue="Custom"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="menu-price" className="form-label">
                    Price (₹)
                  </label>
                  <input
                    id="menu-price"
                    name="price"
                    type="number"
                    min={20}
                    max={2000}
                    required
                    defaultValue={140}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="menu-image" className="form-label">
                    Bottle Style
                  </label>
                  <select id="menu-image" name="image" className="form-select">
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
                <label htmlFor="menu-ingredients" className="form-label">
                  Ingredients
                </label>
                <input
                  id="menu-ingredients"
                  name="ingredients"
                  type="text"
                  required
                  placeholder="Pomegranate, Mint, Lemon"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="menu-description" className="form-label">
                  Short Description
                </label>
                <input
                  id="menu-description"
                  name="description"
                  type="text"
                  required
                  placeholder="Freshly pressed pomegranate with cooling mint."
                  className="form-input"
                />
              </div>
              <button
                type="submit"
                disabled={isAddingMenu}
                className="btn btn-accent btn-sm"
              >
                <PlusCircle size={16} />
                {isAddingMenu ? "Adding to Menu..." : "Save to Juice Menu"}
              </button>
            </form>
          </div>
        )}

        {state?.error && <div className="alert alert-error">{state.error}</div>}
        {state?.success && state?.message && (
          <div className="alert alert-success">{state.message}</div>
        )}

        <form action={formAction}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            <div className="form-group">
              <label htmlFor="juiceId" className="form-label">
                Select Juice
              </label>
              <select
                id="juiceId"
                name="juiceId"
                value={selectedJuiceId}
                onChange={(e) => setSelectedJuiceId(e.target.value)}
                className="form-select"
                required
              >
                {juices.map((juice) => (
                  <option key={juice.id} value={juice.id}>
                    {juice.name} — ₹{juice.price}/bottle
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="deliveryDate" className="form-label">
                Delivery Date
              </label>
              <input
                id="deliveryDate"
                name="deliveryDate"
                type="date"
                value={deliveryDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="frequency" className="form-label">
                Delivery Frequency
              </label>
              <select
                id="frequency"
                name="frequency"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="form-select"
              >
                <option value="Daily">Daily (7 bottles/week)</option>
                <option value="Weekdays">Weekdays (5 bottles/week)</option>
                <option value="Alternate Days">Alternate Days (4 bottles/week)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="deliveryTime" className="form-label">
                Preferred Delivery Time
              </label>
              <select
                id="deliveryTime"
                name="deliveryTime"
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="form-select"
              >
                <option value="Morning">Morning (6:30 AM – 9:00 AM)</option>
                <option value="Afternoon">Afternoon (12:30 PM – 3:00 PM)</option>
              </select>
            </div>
          </div>

          <div
            style={{
              marginTop: "6px",
              marginBottom: "18px",
              padding: "16px",
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-secondary)",
              border: "1px solid var(--color-border)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div>
              <div style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                Estimated Weekly Plan Cost ({frequency})
              </div>
              <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--color-primary)" }}>
                ₹{weeklyEstimate.toLocaleString("en-IN")}{" "}
                <span style={{ fontSize: "0.85rem", fontWeight: 500, color: "var(--color-text-muted)" }}>
                  ({getMultiplier(frequency)} × ₹{selectedJuice?.price || 0})
                </span>
              </div>
            </div>

            <button type="submit" disabled={isPending} className="btn btn-primary">
              <CalendarPlus size={17} />
              {isPending ? "Saving Plan..." : "Save Juice Plan"}
            </button>
          </div>
        </form>
      </div>

      {/* Weekly Planner View */}
      <div className="card" style={{ padding: "24px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          Your Weekly Juice Schedule ({optimisticPlans.length})
        </h2>

        {optimisticPlans.length === 0 ? (
          <p style={{ color: "var(--color-text-muted)" }}>
            No juices planned yet. Use the form above to schedule your first delivery!
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "14px",
            }}
          >
            {optimisticPlans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  padding: "16px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--color-secondary)",
                  border: "1px solid var(--color-border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span className="badge badge-active">{plan.deliveryTime}</span>
                  <button
                    type="button"
                    onClick={() => handleRemove(plan.id)}
                    className="btn btn-danger btn-sm"
                    style={{ padding: "5px 9px" }}
                    aria-label="Remove planned juice"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <strong style={{ fontSize: "1.05rem" }}>
                  {plan.juice?.name || "Fresh Juice"}
                </strong>
                <div style={{ fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
                  {new Date(plan.deliveryDate).toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "short",
                  })}
                </div>
                <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--color-primary)" }}>
                  Frequency: {plan.frequency} • ₹{plan.juice?.price || 0}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
