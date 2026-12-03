"use client";

import { useState } from "react";
import Link from "next/link";
import { LifeBuoy, MessageSquare, Search } from "lucide-react";
import {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
} from "@/lib/validators";
import { TicketPriorityBadge, TicketStatusBadge } from "./TicketBadge";

export default function AdminHelpdeskClient({ tickets }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  const q = search.trim().toLowerCase();
  const filtered = tickets.filter((t) => {
    const matchStatus = statusFilter === "ALL" || t.status === statusFilter;
    const matchCategory =
      categoryFilter === "ALL" || t.category === categoryFilter;
    const matchPriority =
      priorityFilter === "ALL" || t.priority === priorityFilter;
    const matchSearch =
      !q ||
      t.ticketId.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q) ||
      t.user?.name?.toLowerCase().includes(q) ||
      t.user?.email?.toLowerCase().includes(q);
    return matchStatus && matchCategory && matchPriority && matchSearch;
  });

  const openCount = tickets.filter((t) => t.status === "Open").length;
  const inProgressCount = tickets.filter(
    (t) => t.status === "In Progress" || t.status === "Awaiting Customer"
  ).length;
  const resolvedCount = tickets.filter(
    (t) => t.status === "Resolved" || t.status === "Closed"
  ).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div className="card" style={{ padding: "24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <LifeBuoy size={22} color="#2E7D32" />
              <h1 style={{ fontSize: "1.55rem" }}>Helpdesk Ticket Management</h1>
            </div>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
              Review customer support tickets, update priority &amp; status, and reply directly.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <span className="badge badge-expired">Open: {openCount}</span>
            <span className="badge badge-paused">Active: {inProgressCount}</span>
            <span className="badge badge-active">Resolved/Closed: {resolvedCount}</span>
          </div>
        </div>

        {/* Search & Filters */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px",
            marginBottom: "18px",
          }}
        >
          <div style={{ position: "relative" }}>
            <Search
              size={15}
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--color-text-muted)",
              }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ticket ID or customer..."
              className="form-input"
              style={{ paddingLeft: "36px" }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
          >
            <option value="ALL">All Statuses</option>
            {TICKET_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="form-select"
          >
            <option value="ALL">All Categories</option>
            {TICKET_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="form-select"
          >
            <option value="ALL">All Priorities</option>
            {TICKET_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Tickets Table */}
        {filtered.length === 0 ? (
          <p style={{ color: "var(--color-text-muted)" }}>
            No support tickets match the selected filters.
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
                  <th style={{ padding: "10px 8px" }}>Customer</th>
                  <th style={{ padding: "10px 8px" }}>Subject</th>
                  <th style={{ padding: "10px 8px" }}>Category</th>
                  <th style={{ padding: "10px 8px" }}>Priority</th>
                  <th style={{ padding: "10px 8px" }}>Status</th>
                  <th style={{ padding: "10px 8px" }}>Replies</th>
                  <th style={{ padding: "10px 8px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "12px 8px", fontWeight: 700, whiteSpace: "nowrap" }}>
                      {t.ticketId}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <div style={{ fontWeight: 600 }}>{t.user?.name}</div>
                      <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                        {t.user?.email}
                      </div>
                    </td>
                    <td style={{ padding: "12px 8px", fontWeight: 600 }}>{t.subject}</td>
                    <td style={{ padding: "12px 8px" }}>{t.category}</td>
                    <td style={{ padding: "12px 8px" }}>
                      <TicketPriorityBadge priority={t.priority} />
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <TicketStatusBadge status={t.status} />
                    </td>
                    <td style={{ padding: "12px 8px", color: "var(--color-text-muted)" }}>
                      {t._count?.messages ?? 0}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <Link
                        href={`/admin/helpdesk/${t.ticketId}`}
                        className="btn btn-primary btn-sm"
                      >
                        <MessageSquare size={14} />
                        Manage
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
