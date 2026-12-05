"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, Monitor, Moon, Sun, Check } from "lucide-react";

const STORAGE_KEY = "juicetech_theme";
const THEME_EVENT = "juicetech-theme-change";

const OPTIONS = [
  { id: "day", label: "Day", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) || "day";
}

function getServerSnapshot() {
  return "day";
}

export default function ThemeToggle({ compact = false }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const current = OPTIONS.find((opt) => opt.id === theme) || OPTIONS[0];
  const CurrentIcon = current.icon;

  useEffect(() => {
    function handleOutside(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleOutside);
      window.addEventListener("keydown", handleKey);
      return () => {
        document.removeEventListener("mousedown", handleOutside);
        window.removeEventListener("keydown", handleKey);
      };
    }
  }, [open]);

  function selectTheme(nextTheme) {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
    setOpen(false);
  }

  return (
    <div ref={wrapRef} style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Select theme"
        className="btn btn-ghost btn-sm"
        style={{
          padding: compact ? "6px 10px" : "7px 12px",
          fontSize: "0.82rem",
          backgroundColor: "var(--color-secondary)",
          color: "var(--color-text)",
          border: "1px solid var(--color-border)",
          gap: "6px",
        }}
      >
        <CurrentIcon size={14} />
        {!compact && <span>{current.label}</span>}
        <ChevronDown size={13} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Theme options"
          style={{
            position: "absolute",
            right: 0,
            top: "calc(100% + 6px)",
            minWidth: "140px",
            padding: "6px",
            borderRadius: "12px",
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            boxShadow: "var(--shadow-md)",
            zIndex: 80,
            display: "flex",
            flexDirection: "column",
            gap: "3px",
          }}
        >
          {OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => selectTheme(opt.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  backgroundColor: active
                    ? "var(--color-primary-light)"
                    : "transparent",
                  color: active ? "var(--color-primary)" : "var(--color-text)",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  <Icon size={14} />
                  <span>{opt.label}</span>
                </span>
                {active && <Check size={14} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
