"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, ShieldCheck, User } from "lucide-react";
import { loginAction } from "@/actions/auth";
import AuthSplitLayout from "@/components/AuthSplitLayout";
import styles from "@/components/AuthSplitLayout.module.css";

const initialState = { success: false, error: null };

export default function LoginPage() {
  const [roleTab, setRoleTab] = useState("CUSTOMER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  const isAdminTab = roleTab === "ADMIN";

  function switchTab(nextRole) {
    setRoleTab(nextRole);
    setEmail("");
    setPassword("");
  }

  function fillDemo(nextRole) {
    setRoleTab(nextRole);
    if (nextRole === "ADMIN") {
      setEmail("admin@juicetech.in");
      setPassword("Admin@123");
    } else {
      setEmail("aarav@juicetech.in");
      setPassword("Juice@123");
    }
  }

  return (
    <AuthSplitLayout
      title={isAdminTab ? "Admin Sign In" : "Welcome back"}
      subtitle={
        isAdminTab
          ? "Sign in to access the JuiceTech Admin Control Center"
          : "Sign in to your JuiceTech customer account to continue"
      }
    >
      {/* Role Switcher: Customer vs Admin */}
      <div
        role="tablist"
        aria-label="Login role selector"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
          padding: "5px",
          borderRadius: "var(--radius-full)",
          backgroundColor: "var(--color-secondary)",
          border: "1px solid var(--color-border)",
          marginBottom: "18px",
        }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={!isAdminTab}
          onClick={() => switchTab("CUSTOMER")}
          className={`btn btn-sm ${!isAdminTab ? "btn-primary" : ""}`}
          style={{
            backgroundColor: !isAdminTab ? undefined : "transparent",
            color: !isAdminTab ? undefined : "var(--color-text-muted)",
            boxShadow: !isAdminTab ? undefined : "none",
          }}
        >
          <User size={15} />
          Customer Login
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={isAdminTab}
          onClick={() => switchTab("ADMIN")}
          className={`btn btn-sm ${isAdminTab ? "btn-primary" : ""}`}
          style={{
            backgroundColor: isAdminTab ? undefined : "transparent",
            color: isAdminTab ? undefined : "var(--color-text-muted)",
            boxShadow: isAdminTab ? undefined : "none",
          }}
        >
          <ShieldCheck size={15} />
          Admin Login
        </button>
      </div>

      {state?.error && <div className="alert alert-error">{state.error}</div>}

      <form action={formAction}>
        <input type="hidden" name="expectedRole" value={roleTab} />

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            {isAdminTab ? "Admin Email Address" : "Email Address"}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={isAdminTab ? "admin@juicetech.in" : "aarav@juicetech.in"}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <div className={styles.passwordWrap}>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="form-input"
              style={{ paddingRight: "42px" }}
            />
            <button
              type="button"
              className={styles.eyeBtn}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "6px" }}
        >
          {isPending
            ? "Signing in..."
            : isAdminTab
            ? "Sign In as Admin"
            : "Sign In as Customer"}
          <ArrowRight size={17} />
        </button>
      </form>

      <div className={styles.divider}>Quick Demo Fill</div>

      <div
        style={{
          padding: "12px 14px",
          borderRadius: "var(--radius-sm)",
          backgroundColor: "rgba(255, 249, 237, 0.85)",
          border: "1px solid var(--color-border)",
          fontSize: "0.82rem",
          color: "var(--color-text-muted)",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <span>
            <strong style={{ color: "var(--color-text)" }}>Customer:</strong>{" "}
            aarav@juicetech.in
          </span>
          <button
            type="button"
            onClick={() => fillDemo("CUSTOMER")}
            className="btn btn-ghost btn-sm"
            style={{ padding: "4px 10px", fontSize: "0.76rem" }}
          >
            Fill Customer
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <span>
            <strong style={{ color: "var(--color-primary)" }}>Admin:</strong>{" "}
            admin@juicetech.in
          </span>
          <button
            type="button"
            onClick={() => fillDemo("ADMIN")}
            className="btn btn-ghost btn-sm"
            style={{ padding: "4px 10px", fontSize: "0.76rem" }}
          >
            Fill Admin
          </button>
        </div>
      </div>

      {!isAdminTab && (
        <p
          style={{
            textAlign: "center",
            marginTop: "18px",
            fontSize: "0.9rem",
            color: "var(--color-text-muted)",
          }}
        >
          New to JuiceTech?{" "}
          <Link
            href="/register"
            style={{ color: "var(--color-primary)", fontWeight: 700 }}
          >
            Create an account
          </Link>
        </p>
      )}
    </AuthSplitLayout>
  );
}
