"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import { adminUpdateTicketAction } from "@/actions/helpdesk";
import { TICKET_PRIORITIES, TICKET_STATUSES } from "@/lib/validators";

const initialState = { success: false, error: null, message: null };

export default function AdminTicketControls({ ticket }) {
  const [state, formAction, isPending] = useActionState(
    adminUpdateTicketAction,
    initialState
  );

  return (
    <div className="card" style={{ padding: "22px" }}>
      <h2 style={{ fontSize: "1.1rem", marginBottom: "12px" }}>
        Admin Ticket Controls
      </h2>

      {state?.error && <div className="alert alert-error">{state.error}</div>}
      {state?.success && state?.message && (
        <div className="alert alert-success">{state.message}</div>
      )}

      <form
        action={formAction}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "14px",
          alignItems: "end",
        }}
      >
        <input type="hidden" name="ticketCode" value={ticket.ticketId} />

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="admin-ticket-status" className="form-label">
            Ticket Status
          </label>
          <select
            id="admin-ticket-status"
            name="status"
            defaultValue={ticket.status}
            className="form-select"
          >
            {TICKET_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="admin-ticket-priority" className="form-label">
            Priority
          </label>
          <select
            id="admin-ticket-priority"
            name="priority"
            defaultValue={ticket.priority}
            className="form-select"
          >
            {TICKET_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={isPending} className="btn btn-primary">
          <Save size={16} />
          {isPending ? "Updating..." : "Update Ticket"}
        </button>
      </form>
    </div>
  );
}
