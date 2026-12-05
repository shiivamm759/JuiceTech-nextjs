"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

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

  function selectTheme(nextTheme) {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <div
      role="group"
      aria-label="Theme selector"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "2px",
        padding: "3px",
        borderRadius: "9999px",
        backgroundColor: "var(--color-secondary)",
        border: "1px solid var(--color-border)",
      }}
    >
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => selectTheme(opt.id)}
            title={`${opt.label} theme`}
            aria-pressed={active}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              padding: compact ? "4px 8px" : "5px 9px",
              borderRadius: "9999px",
              border: "none",
              cursor: "pointer",
              fontSize: "0.75rem",
              fontWeight: 700,
              backgroundColor: active ? "var(--color-primary)" : "transparent",
              color: active ? "#ffffff" : "var(--color-text-muted)",
              transition: "background-color 0.15s ease, color 0.15s ease",
            }}
          >
            <Icon size={13} />
            {!compact && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
