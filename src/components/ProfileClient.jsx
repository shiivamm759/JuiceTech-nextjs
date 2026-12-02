"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import { updateProfileAction } from "@/actions/profile";

const initialState = { success: false, error: null, message: null };

export default function ProfileClient({ user }) {
  const [state, formAction, isPending] = useActionState(
    updateProfileAction,
    initialState
  );

  return (
    <div className="card" style={{ padding: "24px", maxWidth: "680px" }}>
      <h1 style={{ fontSize: "1.55rem", marginBottom: "6px" }}>
        Customer Profile
      </h1>
      <p style={{ color: "var(--color-text-muted)", marginBottom: "20px" }}>
        Update your contact details and doorstep delivery address.
      </p>

      {state?.error && <div className="alert alert-error">{state.error}</div>}
      {state?.success && state?.message && (
        <div className="alert alert-success">{state.message}</div>
      )}

      <form action={formAction}>
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={user.name}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address (read-only)
          </label>
          <input
            id="email"
            type="email"
            value={user.email}
            disabled
            className="form-input"
            style={{ backgroundColor: "var(--color-secondary)" }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="text"
            defaultValue={user.phone || ""}
            placeholder="+91 98765 43210"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="address" className="form-label">
            Delivery Address
          </label>
          <textarea
            id="address"
            name="address"
            rows={3}
            defaultValue={user.address || ""}
            placeholder="Flat/House No., Street, Area, City, PIN"
            className="form-textarea"
          />
        </div>

        <button type="submit" disabled={isPending} className="btn btn-primary">
          <Save size={17} />
          {isPending ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}
