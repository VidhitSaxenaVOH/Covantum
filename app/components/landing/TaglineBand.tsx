"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import styles from "./TaglineBand.module.css";

const WORDS = [
  "Precision Thinking",
  "Proven Outcomes",
  "Healthcare Advisory",
  "Scientific Communications",
  "HCP Engagement",
  "Digital Strategy",
];

/** Endless tagline ribbon whose speed and direction follow scroll velocity. */
export default function TaglineBand({ tone = "navy" }: { tone?: "navy" | "paper" }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        // start deep into the repeats so a negative timeScale can run "backwards" freely
        loop.totalTime(38 * 400);
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (Math.abs(v) > 10) dir = v > 0 ? 1 : -1;
            const boost = gsap.utils.clamp(1, 5, 1 + Math.abs(v) / 450);
            gsap.to(loop, { timeScale: dir * boost, duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
          },
        });
        // Only run the loop while the band is on screen.
        const vis = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
        });
        return () => {
          st.kill();
          vis.kill();
          loop.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const row = (
    <>
      {WORDS.map((w, i) => (
        <span key={w} className={styles.word}>
          <span className={i % 2 ? styles.outline : undefined}>{w}</span>
          <span className={styles.sep} aria-hidden="true">
            <i />
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div ref={root} className={`${styles.band} ${tone === "paper" ? styles.paper : ""}`} aria-hidden="true">
      <div className={styles.track} data-track>
        <div className={styles.row}>{row}</div>
        <div className={styles.row}>{row}</div>
      </div>
    </div>
  );
}
