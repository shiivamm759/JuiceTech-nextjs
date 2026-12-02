"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { loginAction } from "@/actions/auth";
import AuthSplitLayout from "@/components/AuthSplitLayout";
import styles from "@/components/AuthSplitLayout.module.css";

const initialState = { success: false, error: null };

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <AuthSplitLayout
      title="Welcome back"
      subtitle="Sign in to your JuiceTech account to continue"
    >
      {state?.error && <div className="alert alert-error">{state.error}</div>}

      <form action={formAction}>
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="aarav@juicetech.in"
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
          {isPending ? "Signing in..." : "Sign In"}
          <ArrowRight size={17} />
        </button>
      </form>

      <div className={styles.divider}>Demo Accounts</div>

      <div
        style={{
          padding: "12px 14px",
          borderRadius: "var(--radius-sm)",
          backgroundColor: "rgba(255, 249, 237, 0.8)",
          border: "1px solid var(--color-border)",
          fontSize: "0.82rem",
          color: "var(--color-text-muted)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <div>
          <strong style={{ color: "var(--color-text)" }}>Customer:</strong>{" "}
          aarav@juicetech.in • Juice@123
        </div>
        <div>
          <strong style={{ color: "var(--color-primary)" }}>Admin:</strong>{" "}
          admin@juicetech.in • Admin@123
        </div>
      </div>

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
    </AuthSplitLayout>
  );
}
