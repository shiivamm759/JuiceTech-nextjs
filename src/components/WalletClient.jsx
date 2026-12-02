"use client";

import { useActionState, useState } from "react";
import { PlusCircle, QrCode, ShieldCheck } from "lucide-react";
import { rechargeWalletAction } from "@/actions/wallet";
import TransactionTable from "./TransactionTable";
import WalletBalance from "./WalletBalance";

const PRESET_AMOUNTS = [100, 250, 500, 1000];
const initialState = { success: false, error: null, message: null };

function DemoUpiQrSvg() {
  // Deterministic 21x21 QR-style matrix for simulated UPI demo display
  const blocks = [
    [1,1,1,1,1,1,1,0,1,0,1,1,0,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,1,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,0,1,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,0,1,1,1,1,0,1,0,1,1,0,1],
    [0,1,0,1,1,0,0,0,1,1,0,0,1,0,1,0,1,0,0,1,0],
    [1,1,1,0,1,1,1,1,0,1,1,1,0,1,1,1,0,1,1,0,1],
    [0,0,1,1,0,0,0,1,1,0,1,0,1,0,0,1,1,0,1,1,0],
    [1,0,1,0,1,1,1,0,1,1,0,1,1,1,0,0,1,1,0,0,1],
    [0,0,0,0,0,0,0,0,1,0,1,0,0,1,1,0,1,0,1,1,0],
    [1,1,1,1,1,1,1,0,0,1,1,1,0,1,0,1,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,0,1,1,0,1,0,0,1,0,1,0],
    [1,0,1,1,1,0,1,0,1,1,0,0,1,1,1,1,0,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,0,0,1,1,0,0,1,0],
    [1,0,1,1,1,0,1,0,1,0,1,1,0,1,1,0,1,1,0,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,0],
    [1,1,1,1,1,1,1,0,1,1,0,0,1,1,0,1,1,1,0,1,1],
  ];

  return (
    <svg
      width="148"
      height="148"
      viewBox="0 0 21 21"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Simulated UPI QR Code"
      style={{
        backgroundColor: "#ffffff",
        padding: "10px",
        borderRadius: "12px",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {blocks.map((row, y) =>
        row.map((cell, x) =>
          cell ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              fill="#1c241d"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export default function WalletClient({ wallet }) {
  const [amount, setAmount] = useState(500);
  const [method, setMethod] = useState("Simulated QR Scan Demo");
  const [state, formAction, isPending] = useActionState(
    rechargeWalletAction,
    initialState
  );

  const isQrMethod = method === "Simulated QR Scan Demo";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "18px",
          alignItems: "stretch",
        }}
      >
        <WalletBalance balance={wallet.balance} showAction={false} />

        <div className="card" style={{ padding: "22px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              marginBottom: "10px",
            }}
          >
            <h1 style={{ fontSize: "1.3rem" }}>Add Money to Wallet</h1>
            <span className="badge badge-accent">Simulated Payment</span>
          </div>

          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--color-text-muted)",
              marginBottom: "14px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <ShieldCheck size={15} color="#2E7D32" />
            Demo recharge mode — no real bank transaction is performed.
          </p>

          {state?.error && <div className="alert alert-error">{state.error}</div>}
          {state?.success && state?.message && (
            <div className="alert alert-success">{state.message}</div>
          )}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "14px",
            }}
          >
            {PRESET_AMOUNTS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                className={`btn btn-sm ${
                  Number(amount) === preset ? "btn-primary" : "btn-outline"
                }`}
              >
                + ₹{preset}
              </button>
            ))}
          </div>

          <form action={formAction}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "12px",
                marginBottom: "14px",
              }}
            >
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="amount" className="form-label">
                  Custom Amount (₹)
                </label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min={50}
                  max={50000}
                  step={1}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="method" className="form-label">
                  Payment Method
                </label>
                <select
                  id="method"
                  name="method"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="form-select"
                >
                  <option value="Simulated QR Scan Demo">
                    QR Scan (UPI QR Demo)
                  </option>
                  <option value="Simulated UPI Demo">Simulated UPI ID</option>
                  <option value="Simulated Card Demo">Simulated Card</option>
                  <option value="Simulated NetBanking Demo">
                    Simulated NetBanking
                  </option>
                </select>
              </div>
            </div>

            {isQrMethod && (
              <div
                style={{
                  marginBottom: "14px",
                  padding: "16px",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "rgba(255, 249, 237, 0.85)",
                  border: "1px solid var(--color-border)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <DemoUpiQrSvg />
                <div style={{ flex: 1, minWidth: "160px" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontWeight: 700,
                      color: "var(--color-primary-dark)",
                      marginBottom: "4px",
                    }}
                  >
                    <QrCode size={16} />
                    Scan &amp; Pay ₹{amount || 0}
                  </div>
                  <p
                    style={{
                      fontSize: "0.83rem",
                      color: "var(--color-text-muted)",
                      marginBottom: "6px",
                    }}
                  >
                    Demo UPI QR for GPay, PhonePe, or Paytm. Click below after
                    scanning to credit your wallet.
                  </p>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>
                    UPI ID: <span style={{ color: "var(--color-primary)" }}>juicetech.demo@okaxis</span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              {isQrMethod ? <QrCode size={17} /> : <PlusCircle size={17} />}
              {isPending
                ? "Processing Demo Recharge..."
                : isQrMethod
                ? `Confirm QR Payment ₹${amount || 0} (Demo)`
                : `Add ₹${amount || 0} (Demo)`}
            </button>
          </form>
        </div>
      </div>

      <div className="card" style={{ padding: "24px" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "14px" }}>
          Transaction History
        </h2>
        <TransactionTable transactions={wallet.transactions} />
      </div>
    </div>
  );
}
