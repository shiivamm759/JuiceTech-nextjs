"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { registerAction } from "@/actions/auth";
import AuthSplitLayout from "@/components/AuthSplitLayout";
import styles from "@/components/AuthSplitLayout.module.css";

const initialState = { success: false, error: null, fieldErrors: {} };

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(registerAction, initialState);

  return (
    <AuthSplitLayout
      title="Create your account"
      subtitle="Join JuiceTech and get ₹500 demo wallet credit"
    >
      {state?.error && <div className="alert alert-error">{state.error}</div>}

      <form action={formAction}>
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Aarav Sharma"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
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
              minLength={6}
              placeholder="At least 6 characters"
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

        <div className="form-group">
          <label htmlFor="confirmPassword" className="form-label">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            placeholder="Re-enter password"
            className="form-input"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "6px" }}
        >
          {isPending ? "Creating Account..." : "Create Account"}
          <ArrowRight size={17} />
        </button>
      </form>

      <div className={styles.divider}>Already a member?</div>

      <p
        style={{
          textAlign: "center",
          fontSize: "0.9rem",
          color: "var(--color-text-muted)",
        }}
      >
        Have an account?{" "}
        <Link
          href="/login"
          style={{ color: "var(--color-primary)", fontWeight: 700 }}
        >
          Sign in here
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
