export default function JuicesLoading() {
  return (
    <div
      style={{
        minHeight: "65vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
      }}
    >
      <div className="spinner" />
      <p style={{ color: "var(--color-text-muted)" }}>Loading fresh juice menu...</p>
    </div>
  );
}
