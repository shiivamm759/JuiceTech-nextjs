"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import JuiceCard from "./JuiceCard";
import styles from "./JuiceCarousel.module.css";

export default function JuiceCarousel({ juices = [] }) {
  const [isPaused, setIsPaused] = useState(false);
  const viewportRef = useRef(null);

  if (!juices || juices.length === 0) {
    return null;
  }

  // Duplicate list once for seamless infinite horizontal sliding
  const loopJuices = [...juices, ...juices];

  function scrollByCard(direction) {
    setIsPaused(true);
    if (viewportRef.current) {
      viewportRef.current.scrollBy({
        left: direction * 364,
        behavior: "smooth",
      });
    }
  }

  return (
    <div className={styles.carouselSection}>
      <div className={styles.controlsBar}>
        <span className={styles.hint}>
          Hover any card to pause • {juices.length} fresh cold-pressed blends
        </span>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={() => scrollByCard(-1)}
            aria-label="Slide left"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Resume sliding" : "Pause sliding"}
            title={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={() => scrollByCard(1)}
            aria-label="Slide right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div ref={viewportRef} className={styles.viewport}>
        <div
          className={`${styles.track} ${isPaused ? styles.trackPaused : ""}`}
        >
          {loopJuices.map((juice, idx) => (
            <div key={`${juice.id}-${idx}`} className={styles.slideItem}>
              <JuiceCard juice={juice} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
