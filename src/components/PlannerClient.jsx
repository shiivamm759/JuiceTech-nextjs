"use client";

import { useActionState, useOptimistic, useState } from "react";
import { CalendarPlus, Trash2 } from "lucide-react";
import { addJuicePlanAction, removeJuicePlanAction } from "@/actions/planner";

const initialState = { success: false, error: null, message: null };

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

  const [state, formAction, isPending] = useActionState(addJuicePlanAction, initialState);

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
        <h1 style={{ fontSize: "1.55rem", marginBottom: "6px" }}>Juice Planner</h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "20px" }}>
          Schedule your daily cold-pressed juices, choose your delivery slot, and
          preview your weekly cost estimate.
        </p>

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
