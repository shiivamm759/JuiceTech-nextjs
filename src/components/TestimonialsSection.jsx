"use client";

import { useEffect, useState } from "react";
import { Sparkles, Star, X } from "lucide-react";
import styles from "./TestimonialsSection.module.css";

export default function TestimonialsSection({ testimonials = [] }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setSelected(null);
      }
    }
    if (selected) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [selected]);

  return (
    <>
      <div className={styles.grid}>
        {testimonials.map((t) => (
          <button
            key={t.name}
            type="button"
            className={styles.card}
            onClick={() => setSelected(t)}
          >
            <div>
              <div className={styles.badgeRow}>
                <span className={styles.verified}>
                  <Sparkles size={15} />
                  Verified Subscriber
                </span>
                <span className={styles.readHint}>Click to view →</span>
              </div>
              <p className={styles.quote} style={{ marginTop: "10px" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            <div>
              <div className={styles.authorName}>{t.name}</div>
              <div className={styles.authorCity}>{t.city}</div>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className={styles.overlay}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Experience shared by ${selected.name}`}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTop}>
              <span className="badge badge-active">
                <Sparkles size={14} />
                Verified Subscriber Story
              </span>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setSelected(null)}
                aria-label="Close popup"
              >
                <X size={17} />
              </button>
            </div>

            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={17} fill="#FF9F43" color="#FF9F43" />
              ))}
            </div>

            <p className={styles.modalQuote}>
              &ldquo;{selected.fullStory || selected.quote}&rdquo;
            </p>

            <div className={styles.metaBox}>
              <div>
                <div className={styles.authorName}>{selected.name}</div>
                <div className={styles.authorCity}>{selected.city}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: "var(--color-primary)" }}>
                  {selected.plan || "Monthly Plan"}
                </div>
                <div style={{ color: "var(--color-text-muted)", fontSize: "0.82rem" }}>
                  Favorite: {selected.favorite || "Orange Sunrise"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
