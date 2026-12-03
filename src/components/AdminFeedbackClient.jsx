"use client";

import { useState } from "react";
import { AlertTriangle, Award, MessageSquareHeart, Search, Star } from "lucide-react";
import { FEEDBACK_CATEGORIES } from "@/lib/validators";

export default function AdminFeedbackClient({ feedbacks, analytics }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [ratingFilter, setRatingFilter] = useState("ALL");

  const q = search.trim().toLowerCase();
  const filtered = feedbacks.filter((fb) => {
    const matchCategory =
      categoryFilter === "ALL" || fb.category === categoryFilter;
    const matchRating =
      ratingFilter === "ALL" || fb.rating === Number(ratingFilter);
    const matchSearch =
      !q ||
      fb.message.toLowerCase().includes(q) ||
      fb.user?.name?.toLowerCase().includes(q) ||
      fb.user?.email?.toLowerCase().includes(q) ||
      (fb.orderId && fb.orderId.toLowerCase().includes(q));
    return matchCategory && matchRating && matchSearch;
  });

  const statCards = [
    {
      label: "Total Submissions",
      value: analytics.totalCount,
      icon: MessageSquareHeart,
      color: "var(--color-primary)",
      bg: "var(--color-primary-light)",
    },
    {
      label: "Average Rating",
      value: `${analytics.averageRating} / 5`,
      icon: Star,
      color: "var(--color-accent-dark)",
      bg: "var(--color-accent-light)",
    },
    {
      label: "5-Star Reviews",
      value: analytics.fiveStarCount,
      icon: Award,
      color: "var(--color-primary-dark)",
      bg: "var(--color-secondary)",
    },
    {
      label: "Low Ratings (1–2 ★)",
      value: analytics.lowRatingCount,
      icon: AlertTriangle,
      color: "var(--color-danger)",
      bg: "var(--color-danger-light)",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Feedback Analytics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
        }}
      >
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="card"
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "var(--color-text-muted)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                }}
              >
                <span>{item.label}</span>
                <span
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "10px",
                    backgroundColor: item.bg,
                    color: item.color,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={17} />
                </span>
              </div>
              <div style={{ fontSize: "1.65rem", fontWeight: 800 }}>
                {item.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feedback List & Filters */}
      <div className="card" style={{ padding: "24px" }}>
        <div style={{ marginBottom: "16px" }}>
          <h1 style={{ fontSize: "1.55rem", marginBottom: "4px" }}>
            Customer Feedback Management
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
            Read-only view of customer ratings, suggestions, and product reviews.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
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
              placeholder="Search customer, order, or message..."
              className="form-input"
              style={{ paddingLeft: "36px" }}
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="form-select"
          >
            <option value="ALL">All Categories</option>
            {FEEDBACK_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="form-select"
          >
            <option value="ALL">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: "var(--color-text-muted)" }}>
            No customer feedback matches the selected filters.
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
                  <th style={{ padding: "10px 8px" }}>Customer</th>
                  <th style={{ padding: "10px 8px" }}>Category</th>
                  <th style={{ padding: "10px 8px" }}>Rating</th>
                  <th style={{ padding: "10px 8px" }}>Message</th>
                  <th style={{ padding: "10px 8px" }}>Order Ref</th>
                  <th style={{ padding: "10px 8px" }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((fb) => (
                  <tr key={fb.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "12px 8px" }}>
                      <div style={{ fontWeight: 600 }}>{fb.user?.name}</div>
                      <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                        {fb.user?.email}
                      </div>
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <span className="badge badge-active">{fb.category}</span>
                    </td>
                    <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "3px" }}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            size={14}
                            fill={n <= fb.rating ? "#FF9F43" : "none"}
                            color={n <= fb.rating ? "#FF9F43" : "#cbd5e1"}
                          />
                        ))}
                        <span style={{ marginLeft: "4px", fontWeight: 700 }}>
                          ({fb.rating})
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 8px", maxWidth: "360px" }}>
                      {fb.message}
                    </td>
                    <td style={{ padding: "12px 8px", color: "var(--color-text-muted)" }}>
                      {fb.orderId || "—"}
                    </td>
                    <td
                      style={{
                        padding: "12px 8px",
                        color: "var(--color-text-muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {new Date(fb.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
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
