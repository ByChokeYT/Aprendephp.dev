"use client";

import { useEffect, useRef } from "react";

export function InteractiveGridBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasHoverPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReduced || !hasHoverPointer) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let active = false;
    let rafId: number | null = null;

    const update = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      el.style.setProperty("--mx", `${currentX.toFixed(1)}px`);
      el.style.setProperty("--my", `${currentY.toFixed(1)}px`);

      const dist = Math.abs(targetX - currentX) + Math.abs(targetY - currentY);
      if (dist > 0.5) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        el.style.setProperty("--grid-hover-opacity", "1");
      }
      schedule();
    };

    const handleLeave = () => {
      active = false;
      el.style.setProperty("--grid-hover-opacity", "0");
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none interactive-grid-bg"
    >
      {/* Base subtle graph-paper grid */}
      <div className="absolute inset-0 interactive-grid-base" />

      {/* Mouse-reactive glowing indigo grid overlay */}
      <div className="absolute inset-0 interactive-grid-highlight" />

      {/* Soft ambient cursor glow */}
      <div className="absolute inset-0 interactive-grid-glow" />
    </div>
  );
}
