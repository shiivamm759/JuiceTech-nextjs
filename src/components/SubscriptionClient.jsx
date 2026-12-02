"use client";

import { useActionState, useState } from "react";
import { PauseCircle, PlayCircle, Repeat } from "lucide-react";
import {
  pauseSubscriptionAction,
  resumeSubscriptionAction,
  subscribeAction,
} from "@/actions/subscription";
import SubscriptionStatus from "./SubscriptionStatus";

const initialState = { success: false, error: null, message: null };

export default function SubscriptionClient({
  subscription,
  plans,
  walletBalance,
}) {
  const [subscribeState, subscribeFormAction, isSubscribing] = useActionState(
    subscribeAction,
    initialState
  );
  const [pauseState, pauseFormAction, isPausing] = useActionState(
    pauseSubscriptionAction,
    initialState
  );
  const [resumeState, resumeFormAction, isResuming] = useActionState(
    resumeSubscriptionAction,
    initialState
  );

  const todayStr = new Date().toISOString().split("T")[0];
  const [pauseStartDate, setPauseStartDate] = useState(todayStr);
  const [resumeDate, setResumeDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split("T")[0];
  });

  const feedback =
    pauseState?.error ||
    resumeState?.error ||
    subscribeState?.error ||
    pauseState?.message ||
    resumeState?.message ||
    subscribeState?.message;

  const isError = Boolean(
    pauseState?.error || resumeState?.error || subscribeState?.error
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      {feedback && (
        <div className={`alert ${isError ? "alert-error" : "alert-success"}`}>
          {feedback}
        </div>
      )}

      {/* Current Subscription Card */}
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
              Subscription Management
            </h1>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
              View your active plan, pause deliveries during travel, or switch plans.
            </p>
          </div>
          <SubscriptionStatus status={subscription?.status || "No Plan"} />
        </div>

        {subscription ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: "14px",
              padding: "18px",
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-secondary)",
              border: "1px solid var(--color-border)",
            }}
          >
            <div>
              <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                Current Plan
              </div>
              <strong style={{ fontSize: "1.1rem" }}>{subscription.planName}</strong>
            </div>
            <div>
              <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                Plan Price
              </div>
              <strong style={{ fontSize: "1.1rem", color: "var(--color-primary)" }}>
                ₹{subscription.price.toLocaleString("en-IN")}
              </strong>
            </div>
            <div>
              <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                Frequency
              </div>
              <strong>{subscription.frequency}</strong>
            </div>
            <div>
              <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                Start Date
              </div>
              <strong>
                {new Date(subscription.startDate).toLocaleDateString("en-IN")}
              </strong>
            </div>
            <div>
              <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                End Date
              </div>
              <strong>
                {new Date(subscription.endDate).toLocaleDateString("en-IN")}
              </strong>
            </div>
          </div>
        ) : (
          <p style={{ color: "var(--color-text-muted)" }}>
            You don&apos;t have an active subscription yet. Pick a plan below to get
            started!
          </p>
        )}

        {/* Pause / Resume Controls */}
        {subscription && subscription.status !== "Expired" && (
          <div
            style={{
              marginTop: "22px",
              paddingTop: "20px",
              borderTop: "1px solid var(--color-border)",
            }}
          >
            {subscription.status === "Paused" ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "14px",
                  padding: "16px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--color-warning-light)",
                }}
              >
                <div>
                  <strong style={{ color: "var(--color-warning)" }}>
                    Subscription Currently Paused
                  </strong>
                  <div style={{ fontSize: "0.9rem", color: "var(--color-text)" }}>
                    Paused from{" "}
                    {subscription.pauseStartDate
                      ? new Date(subscription.pauseStartDate).toLocaleDateString("en-IN")
                      : "today"}{" "}
                    until{" "}
                    {subscription.resumeDate
                      ? new Date(subscription.resumeDate).toLocaleDateString("en-IN")
                      : "manual resume"}
                    .
                  </div>
                </div>

                <form action={resumeFormAction}>
                  <input
                    type="hidden"
                    name="subscriptionId"
                    value={subscription.id}
                  />
                  <button
                    type="submit"
                    disabled={isResuming}
                    className="btn btn-primary btn-sm"
                  >
                    <PlayCircle size={16} />
                    {isResuming ? "Resuming..." : "Resume Subscription Now"}
                  </button>
                </form>
              </div>
            ) : (
              <form action={pauseFormAction}>
                <input
                  type="hidden"
                  name="subscriptionId"
                  value={subscription.id}
                />
                <h3 style={{ fontSize: "1.05rem", marginBottom: "12px" }}>
                  Pause Subscription
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "14px",
                    alignItems: "end",
                  }}
                >
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="pauseStartDate" className="form-label">
                      Pause Start Date
                    </label>
                    <input
                      id="pauseStartDate"
                      name="pauseStartDate"
                      type="date"
                      min={todayStr}
                      value={pauseStartDate}
                      onChange={(e) => setPauseStartDate(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="resumeDate" className="form-label">
                      Resume Date
                    </label>
                    <input
                      id="resumeDate"
                      name="resumeDate"
                      type="date"
                      min={pauseStartDate}
                      value={resumeDate}
                      onChange={(e) => setResumeDate(e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isPausing}
                    className="btn btn-accent"
                  >
                    <PauseCircle size={17} />
                    {isPausing ? "Pausing..." : "Pause Deliveries"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Choose or Switch Plan */}
      <div className="card" style={{ padding: "24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "16px",
          }}
        >
          <h2 style={{ fontSize: "1.2rem" }}>Available Subscription Plans</h2>
          <span className="badge badge-active">
            Wallet Balance: ₹{walletBalance.toLocaleString("en-IN")}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "16px",
          }}
        >
          {plans.map((plan) => (
            <form
              key={plan.name}
              action={subscribeFormAction}
              style={{
                padding: "20px",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--color-secondary)",
                border: "1px solid var(--color-border)",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <input type="hidden" name="planName" value={plan.name} />
              <input type="hidden" name="frequency" value={plan.frequency} />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong style={{ fontSize: "1.12rem" }}>{plan.name}</strong>
                <span className="badge badge-accent">{plan.durationLabel}</span>
              </div>

              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--color-primary)" }}>
                ₹{plan.price.toLocaleString("en-IN")}
              </div>

              <p style={{ fontSize: "0.86rem", color: "var(--color-text-muted)", flex: 1 }}>
                {plan.description}
              </p>

              <button
                type="submit"
                disabled={isSubscribing}
                className="btn btn-primary btn-sm"
              >
                <Repeat size={15} />
                {isSubscribing ? "Activating..." : `Activate ${plan.name}`}
              </button>
            </form>
          ))}
        </div>
      </div>
    </div>
  );
}
