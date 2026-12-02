"use client";

import Link from "next/link";

export default function GlobalError({ error, reset }) {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        className="card"
        style={{ maxWidth: "480px", padding: "32px", textAlign: "center" }}
      >
        <h2 style={{ marginBottom: "10px", color: "var(--color-danger)" }}>
          Something went wrong
        </h2>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "22px" }}>
          {error?.message || "An unexpected error occurred while loading this page."}
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button onClick={() => reset()} className="btn btn-primary">
            Try Again
          </button>
          <Link href="/" className="btn btn-ghost">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
