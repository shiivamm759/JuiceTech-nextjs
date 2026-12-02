export default function GlobalLoading() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px",
      }}
    >
      <div className="spinner" />
      <p style={{ color: "var(--color-text-muted)", fontWeight: 500 }}>
        Squeezing fresh data...
      </p>
    </div>
  );
}
