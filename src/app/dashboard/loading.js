export default function DashboardLoading() {
  return (
    <div
      className="card"
      style={{
        padding: "48px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <div className="spinner" />
      <p style={{ color: "var(--color-text-muted)" }}>
        Loading your dashboard...
      </p>
    </div>
  );
}
