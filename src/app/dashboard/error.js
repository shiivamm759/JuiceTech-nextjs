"use client";

import Link from "next/link";

export default function DashboardError({ error, reset }) {
  return (
    <div className="card" style={{ padding: "32px", textAlign: "center" }}>
      <h2 style={{ color: "var(--color-danger)", marginBottom: "8px" }}>
        Dashboard Error
      </h2>
      <p style={{ color: "var(--color-text-muted)", marginBottom: "18px" }}>
        {error?.message || "Could not load dashboard data. Please check your database connection."}
      </p>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={() => reset()} className="btn btn-primary btn-sm">
          Retry
        </button>
        <Link href="/" className="btn btn-ghost btn-sm">
          Home
        </Link>
      </div>
    </div>
  );
}
