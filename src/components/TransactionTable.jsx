export default function TransactionTable({ transactions = [] }) {
  if (!transactions || transactions.length === 0) {
    return (
      <p style={{ color: "var(--color-text-muted)", padding: "12px 0" }}>
        No wallet transactions recorded yet.
      </p>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "0.9rem",
        }}
      >
        <thead>
          <tr
            style={{
              textAlign: "left",
              borderBottom: "1.5px solid var(--color-border)",
              color: "var(--color-text-muted)",
              fontSize: "0.82rem",
              textTransform: "uppercase",
            }}
          >
            <th style={{ padding: "10px 8px" }}>Txn ID</th>
            <th style={{ padding: "10px 8px" }}>Type</th>
            <th style={{ padding: "10px 8px" }}>Description</th>
            <th style={{ padding: "10px 8px" }}>Date</th>
            <th style={{ padding: "10px 8px" }}>Amount</th>
            <th style={{ padding: "10px 8px" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => {
            const isCredit = tx.type === "CREDIT";
            return (
              <tr
                key={tx.id}
                style={{ borderBottom: "1px solid var(--color-border)" }}
              >
                <td style={{ padding: "12px 8px", fontWeight: 600 }}>
                  #TXN-{String(tx.id).padStart(4, "0")}
                </td>
                <td style={{ padding: "12px 8px" }}>
                  <span
                    className={`badge ${
                      isCredit ? "badge-active" : "badge-accent"
                    }`}
                  >
                    {tx.type}
                  </span>
                </td>
                <td style={{ padding: "12px 8px" }}>{tx.description}</td>
                <td
                  style={{
                    padding: "12px 8px",
                    color: "var(--color-text-muted)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {new Date(tx.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td
                  style={{
                    padding: "12px 8px",
                    fontWeight: 700,
                    color: isCredit ? "var(--color-primary)" : "var(--color-text)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {isCredit ? "+" : "-"}₹{tx.amount.toLocaleString("en-IN")}
                </td>
                <td style={{ padding: "12px 8px" }}>
                  <span className="badge badge-active">{tx.status}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
