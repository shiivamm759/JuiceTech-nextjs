"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowLeft, Send, ShieldCheck, User } from "lucide-react";
import {
  adminReplyTicketAction,
  sendCustomerMessageAction,
} from "@/actions/helpdesk";
import { TicketPriorityBadge, TicketStatusBadge } from "./TicketBadge";

const initialState = { success: false, error: null, message: null };

export default function TicketConversationClient({
  ticket,
  backHref,
  isAdmin = false,
}) {
  const actionFn = isAdmin ? adminReplyTicketAction : sendCustomerMessageAction;
  const [state, formAction, isPending] = useActionState(actionFn, initialState);

  const isClosedForCustomer = !isAdmin && ticket.status === "Closed";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <Link href={backHref} className="btn btn-ghost btn-sm">
          <ArrowLeft size={15} />
          Back to Helpdesk
        </Link>
      </div>

      {/* Ticket Summary Card */}
      <div className="card" style={{ padding: "24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <div>
            <div style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--color-primary)" }}>
              {ticket.ticketId} • {ticket.category}
              {ticket.orderId ? ` • Order ${ticket.orderId}` : ""}
            </div>
            <h1 style={{ fontSize: "1.45rem", marginTop: "4px" }}>
              {ticket.subject}
            </h1>
          </div>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <TicketPriorityBadge priority={ticket.priority} />
            <TicketStatusBadge status={ticket.status} />
          </div>
        </div>

        <div
          style={{
            padding: "14px 16px",
            borderRadius: "var(--radius-sm)",
            backgroundColor: "var(--color-secondary)",
            border: "1px solid var(--color-border)",
            fontSize: "0.92rem",
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: "4px" }}>
            Original Complaint
          </div>
          <p style={{ color: "var(--color-text)" }}>{ticket.description}</p>
          <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)", marginTop: "8px" }}>
            Submitted by {ticket.user?.name} ({ticket.user?.email}) on{" "}
            {new Date(ticket.createdAt).toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      {/* Conversation History */}
      <div className="card" style={{ padding: "24px" }}>
        <h2 style={{ fontSize: "1.15rem", marginBottom: "16px" }}>
          Conversation History ({ticket.messages.length})
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "22px" }}>
          {ticket.messages.map((msg) => {
            const fromAdmin = msg.senderRole === "ADMIN";
            return (
              <div
                key={msg.id}
                style={{
                  padding: "14px 16px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: fromAdmin
                    ? "var(--color-primary-light)"
                    : "var(--color-secondary)",
                  border: `1px solid ${
                    fromAdmin ? "#bfe3c2" : "var(--color-border)"
                  }`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "6px",
                    fontSize: "0.82rem",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontWeight: 700,
                      color: fromAdmin
                        ? "var(--color-primary-dark)"
                        : "var(--color-text)",
                    }}
                  >
                    {fromAdmin ? <ShieldCheck size={14} /> : <User size={14} />}
                    {msg.sender?.name || (fromAdmin ? "JuiceTech Support" : "Customer")} (
                    {fromAdmin ? "Admin" : "Customer"})
                  </span>
                  <span style={{ color: "var(--color-text-muted)" }}>
                    {new Date(msg.createdAt).toLocaleString("en-IN")}
                  </span>
                </div>
                <p style={{ fontSize: "0.94rem", color: "var(--color-text)" }}>
                  {msg.message}
                </p>
              </div>
            );
          })}
        </div>

        {/* Reply Form */}
        {state?.error && <div className="alert alert-error">{state.error}</div>}
        {state?.success && state?.message && (
          <div className="alert alert-success">{state.message}</div>
        )}

        {isClosedForCustomer ? (
          <div className="alert" style={{ backgroundColor: "var(--color-secondary)", border: "1px solid var(--color-border)" }}>
            This ticket is marked as <strong>Closed</strong>. If you need further help,
            please raise a new ticket.
          </div>
        ) : (
          <form action={formAction}>
            <input type="hidden" name="ticketCode" value={ticket.ticketId} />
            <div className="form-group">
              <label htmlFor="reply-message" className="form-label">
                {isAdmin ? "Send Admin Reply" : "Send Follow-up Message"}
              </label>
              <textarea
                id="reply-message"
                name="message"
                rows={3}
                required
                minLength={2}
                placeholder={
                  isAdmin
                    ? "Write a helpful response to the customer..."
                    : "Add more details or reply to our support team..."
                }
                className="form-textarea"
              />
            </div>
            <button type="submit" disabled={isPending} className="btn btn-primary btn-sm">
              <Send size={15} />
              {isPending ? "Sending..." : isAdmin ? "Send Reply" : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
