"use client";

import { useActionState } from "react";
import Link from "next/link";
import { LifeBuoy, MessageSquare, Send } from "lucide-react";
import { createTicketAction } from "@/actions/helpdesk";
import { TICKET_CATEGORIES } from "@/lib/validators";
import { TicketPriorityBadge, TicketStatusBadge } from "./TicketBadge";

const initialState = { success: false, error: null, message: null };

export default function CustomerHelpdeskClient({ tickets, deliveries }) {
  const [state, formAction, isPending] = useActionState(
    createTicketAction,
    initialState
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      {/* Raise a Support Ticket */}
      <div className="card" style={{ padding: "24px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "6px",
          }}
        >
          <LifeBuoy size={22} color="#2E7D32" />
          <h1 style={{ fontSize: "1.55rem" }}>Helpdesk &amp; Support</h1>
        </div>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "20px" }}>
          Facing an issue with an order, delivery, wallet payment, or subscription?
          Raise a support ticket and track replies here.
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
              gap: "14px",
            }}
          >
            <div className="form-group">
              <label htmlFor="category" className="form-label">
                Ticket Category
              </label>
              <select
                id="category"
                name="category"
                className="form-select"
                defaultValue="Order"
                required
              >
                {TICKET_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="orderId" className="form-label">
                Order Reference (Optional)
              </label>
              <select id="orderId" name="orderId" className="form-select" defaultValue="">
                <option value="">No specific order</option>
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
            <label htmlFor="subject" className="form-label">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              minLength={4}
              maxLength={140}
              placeholder="e.g., Morning delivery arrived late today"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              required
              minLength={10}
              placeholder="Please describe your issue in detail so our support team can resolve it quickly..."
              className="form-textarea"
            />
          </div>

          <button type="submit" disabled={isPending} className="btn btn-primary">
            <Send size={16} />
            {isPending ? "Submitting Ticket..." : "Raise Support Ticket"}
          </button>
        </form>
      </div>

      {/* My Support Tickets */}
      <div className="card" style={{ padding: "24px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          My Support Tickets ({tickets.length})
        </h2>

        {tickets.length === 0 ? (
          <p style={{ color: "var(--color-text-muted)" }}>
            You haven&apos;t raised any support tickets yet.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
              <thead>
                <tr
                  style={{
                    textAlign: "left",
                    borderBottom: "1.5px solid var(--color-border)",
                    color: "var(--color-text-muted)",
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                  }}
                >
                  <th style={{ padding: "10px 8px" }}>Ticket ID</th>
                  <th style={{ padding: "10px 8px" }}>Subject</th>
                  <th style={{ padding: "10px 8px" }}>Category</th>
                  <th style={{ padding: "10px 8px" }}>Submitted</th>
                  <th style={{ padding: "10px 8px" }}>Priority</th>
                  <th style={{ padding: "10px 8px" }}>Status</th>
                  <th style={{ padding: "10px 8px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "12px 8px", fontWeight: 700, whiteSpace: "nowrap" }}>
                      {t.ticketId}
                    </td>
                    <td style={{ padding: "12px 8px", fontWeight: 600 }}>{t.subject}</td>
                    <td style={{ padding: "12px 8px" }}>{t.category}</td>
                    <td
                      style={{
                        padding: "12px 8px",
                        color: "var(--color-text-muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {new Date(t.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <TicketPriorityBadge priority={t.priority} />
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <TicketStatusBadge status={t.status} />
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <Link
                        href={`/dashboard/helpdesk/${t.ticketId}`}
                        className="btn btn-outline btn-sm"
                      >
                        <MessageSquare size={14} />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
