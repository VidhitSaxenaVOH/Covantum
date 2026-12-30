"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "./gsap";
import { markIntroDone } from "./intro";
import styles from "./Preloader.module.css";

const SEEN_KEY = "cv-intro-seen";

/**
 * Intro sequence: the (all-white, approved) hexagon mark is revealed, a
 * 0 → 100 counter runs, the "Precision Thinking — Proven Outcomes" connector
 * draws, then two curtains lift. Plays fully once per session; repeat visits
 * and reduced-motion users get a quick fade.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem(SEEN_KEY) === "1";
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // storage unavailable (private mode) — just play the intro
      }

      const finish = () => {
        markIntroDone();
        setGone(true);
      };

      // Safety net: never let the intro block the page (e.g. if animation
      // frames are paused because the tab opened in the background).
      const failsafe = window.setTimeout(finish, 6000);
      const cleanup = () => window.clearTimeout(failsafe);

      if (reduce || seen) {
        gsap.to(el, { autoAlpha: 0, duration: 0.35, delay: 0.05, onComplete: finish });
        return cleanup;
      }

      const counter = { v: 0 };
      const num = el.querySelector<HTMLElement>("[data-count]");
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.fromTo(
        "[data-mark]",
        { clipPath: "inset(100% 0% 0% 0%)", scale: 0.86 },
        { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.1 }
      )
        .to(
          counter,
          {
            v: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate: () => {
              if (num) num.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0
        )
        .fromTo("[data-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.9, stagger: 0.12 }, 0.35)
        .fromTo("[data-dot]", { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(3)" }, 0.75)
        .fromTo("[data-word]", { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0.45)
        .addLabel("out", 1.55)
        .to("[data-inner]", { y: -40, autoAlpha: 0, duration: 0.5, ease: "power3.in" }, "out")
        .to("[data-curtain='a']", { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, "out+=0.15")
        .to("[data-curtain='b']", { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, "out+=0.27")
        .add(markIntroDone, "out+=0.55")
        .add(finish);
      return cleanup;
    },
    { scope: root }
  );

  if (gone) return null;

  return (
    <div ref={root} className={styles.root} aria-hidden="true">
      <noscript>
        <style>{`.${styles.root}{display:none}`}</style>
      </noscript>
      <div className={styles.curtainB} data-curtain="b" />
      <div className={styles.curtainA} data-curtain="a">
        <div className={styles.inner} data-inner>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/covantum-mark.png" alt="" className={styles.mark} data-mark width={96} height={96} />
          <div className={styles.tagline}>
            <span className={styles.mask}>
              <span data-word>Precision Thinking</span>
            </span>
            <span className={styles.connector}>
              <span className={styles.line} data-line />
              <span className={styles.ring}>
                <span className={styles.dot} data-dot />
              </span>
              <span className={styles.line} data-line />
            </span>
            <span className={styles.mask}>
              <span data-word className={styles.teal}>
                Proven Outcomes
              </span>
            </span>
          </div>
        </div>
        <span className={styles.count} data-count>
          000
        </span>
      </div>
    </div>
  );
}
