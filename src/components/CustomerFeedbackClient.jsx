"use client";

import { useActionState, useState } from "react";
import { MessageSquareHeart, Send, Star } from "lucide-react";
import { submitFeedbackAction } from "@/actions/feedback";
import { FEEDBACK_CATEGORIES } from "@/lib/validators";

const initialState = { success: false, error: null, message: null };

export default function CustomerFeedbackClient({ feedbacks, deliveries }) {
  const [rating, setRating] = useState(5);
  const [state, formAction, isPending] = useActionState(
    submitFeedbackAction,
    initialState
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      {/* Submit Feedback Form */}
      <div className="card" style={{ padding: "24px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "6px",
          }}
        >
          <MessageSquareHeart size={22} color="#2E7D32" />
          <h1 style={{ fontSize: "1.55rem" }}>Customer Feedback</h1>
        </div>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "20px" }}>
          Share your rating and suggestions on our juices, delivery, or website experience.
        </p>

        {state?.error && <div className="alert alert-error">{state.error}</div>}
        {state?.success && state?.message && (
          <div className="alert alert-success">{state.message}</div>
        )}

        <form action={formAction}>
          <input type="hidden" name="rating" value={rating} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "14px",
            }}
          >
            <div className="form-group">
              <label htmlFor="fb-category" className="form-label">
                Feedback Category
              </label>
              <select
                id="fb-category"
                name="category"
                className="form-select"
                defaultValue="Overall Experience"
                required
              >
                {FEEDBACK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="fb-orderId" className="form-label">
                Order Reference (Optional)
              </label>
              <select id="fb-orderId" name="orderId" className="form-select" defaultValue="">
                <option value="">General feedback</option>
                {deliveries.map((del) => {
                  const ref = `#DEL-${String(del.id).padStart(4, "0")}`;
                  return (
                    <option key={del.id} value={ref}>
                      {ref} — {del.juice?.name || "Juice"} (
                      {new Date(del.deliveryDate).toLocaleDateString("en-IN")})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="form-group">
            <span className="form-label">Your Rating ({rating} / 5)</span>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {[1, 2, 3, 4, 5].map((starValue) => {
                const active = starValue <= rating;
                return (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setRating(starValue)}
                    aria-label={`Rate ${starValue} out of 5`}
                    style={{
                      background: active
                        ? "var(--color-accent-light)"
                        : "var(--color-secondary)",
                      border: `1px solid ${
                        active ? "var(--color-accent)" : "var(--color-border)"
                      }`,
                      borderRadius: "10px",
                      padding: "8px 10px",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    <Star
                      size={20}
                      fill={active ? "#FF9F43" : "none"}
                      color={active ? "#FF9F43" : "#9ca3af"}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="fb-message" className="form-label">
              Feedback Message
            </label>
            <textarea
              id="fb-message"
              name="message"
              rows={3}
              required
              minLength={5}
              placeholder="Tell us what you loved or how we can improve..."
              className="form-textarea"
            />
          </div>

          <button type="submit" disabled={isPending} className="btn btn-primary">
            <Send size={16} />
            {isPending ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>

      {/* Feedback History */}
      <div className="card" style={{ padding: "24px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          Your Feedback History ({feedbacks.length})
        </h2>

        {feedbacks.length === 0 ? (
          <p style={{ color: "var(--color-text-muted)" }}>
            You haven&apos;t submitted any feedback yet.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {feedbacks.map((fb) => (
              <div
                key={fb.id}
                style={{
                  padding: "16px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--color-secondary)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "8px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span className="badge badge-active">{fb.category}</span>
                    {fb.orderId && (
                      <span className="badge badge-accent">{fb.orderId}</span>
                    )}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={15}
                        fill={n <= fb.rating ? "#FF9F43" : "none"}
                        color={n <= fb.rating ? "#FF9F43" : "#cbd5e1"}
                      />
                    ))}
                  </div>
                </div>

                <p style={{ fontSize: "0.94rem", color: "var(--color-text)" }}>
                  {fb.message}
                </p>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--color-text-muted)",
                    marginTop: "6px",
                  }}
                >
                  Submitted on{" "}
                  {new Date(fb.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
