"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap";
import styles from "./Cursor.module.css";

const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, [data-cursor]";

/**
 * A soft ring that trails the pointer and grows over interactive elements.
 * Desktop (fine pointer) only; the native cursor stays visible for usability.
 * An element can show a short label in the ring with data-cursor="View".
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    gsap.set(ring, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const xTo = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
    let visible = false;
    let hovering: Element | null = null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      xTo(e.clientX);
      yTo(e.clientY);
      if (!visible) {
        visible = true;
        gsap.set(ring, { x: e.clientX, y: e.clientY });
        gsap.to(ring, { autoAlpha: 1, duration: 0.3 });
      }
      const target = (e.target as Element | null)?.closest?.(INTERACTIVE) ?? null;
      if (target === hovering) return;
      hovering = target;
      const text = target?.getAttribute("data-cursor") || "";
      label.textContent = text;
      ring.dataset.state = target ? (text ? "label" : "hover") : "idle";
    };
    const onLeave = () => {
      visible = false;
      gsap.to(ring, { autoAlpha: 0, duration: 0.3 });
    };
    const onDown = () => gsap.to(ring, { scale: 0.8, duration: 0.15 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.3, ease: "back.out(3)" });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      gsap.killTweensOf(ring);
    };
  }, []);

  return (
    <div ref={ringRef} className={styles.ring} data-state="idle" aria-hidden="true">
      <span ref={labelRef} className={styles.label} />
    </div>
  );
}
