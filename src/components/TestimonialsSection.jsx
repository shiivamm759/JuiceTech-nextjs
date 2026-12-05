"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, Star, X } from "lucide-react";
import styles from "./TestimonialsSection.module.css";

export default function TestimonialsSection({ testimonials = [] }) {
  const [selected, setSelected] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const viewportRef = useRef(null);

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

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  // Duplicate list once for seamless infinite horizontal sliding
  const loopItems = [...testimonials, ...testimonials];

  function scrollByCard(direction) {
    setIsPaused(true);
    if (viewportRef.current) {
      viewportRef.current.scrollBy({
        left: direction * 372,
        behavior: "smooth",
      });
    }
  }

  return (
    <>
      <div className={styles.carouselWrap}>
        <div className={styles.controlsBar}>
          <span className={styles.hint}>
            Hover to pause • Click any story to read more
          </span>
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={() => scrollByCard(-1)}
              aria-label="Slide testimonials left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume testimonials" : "Pause testimonials"}
            >
              {isPaused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={() => scrollByCard(1)}
              aria-label="Slide testimonials right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div ref={viewportRef} className={styles.viewport}>
          <div
            className={`${styles.track} ${
              isPaused || selected ? styles.trackPaused : ""
            }`}
          >
            {loopItems.map((t, idx) => (
              <div key={`${t.name}-${idx}`} className={styles.slideItem}>
                <button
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
              </div>
            ))}
          </div>
        </div>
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
