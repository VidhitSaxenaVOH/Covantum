"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "./gsap";
import { onIntroDone } from "./intro";
import { pillars, practices } from "./content";
import { scrollToId } from "./scroll";
import { Cta, SplitReveal } from "./ui";
import styles from "./Hero.module.css";

/** Pointy-top hexagon path centred on (cx, cy). */
function hex(cx: number, cy: number, r: number) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  });
  return `M${pts.join("L")}Z`;
}

const LABEL_POS = ["tl", "tr", "br", "bl"] as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => onIntroDone(() => setReady(true)), []);

  // Entrance once the intro has lifted.
  useGSAP(
    () => {
      if (!ready) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-eyebrow]", { y: 16, autoAlpha: 0, duration: 0.9 }, 0.1)
        .from("[data-hero-copy]", { y: 26, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.55)
        .from("[data-hero-cta] > *", { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.75)
        .from("[data-ring]", { scale: 0.6, autoAlpha: 0, duration: 1.6, stagger: 0.12, transformOrigin: "50% 50%" }, 0.1)
        .from("[data-mark]", { scale: 0.7, autoAlpha: 0, duration: 1.4 }, 0.3)
        .from("[data-leader]", { strokeDashoffset: 1, duration: 1.1, stagger: 0.1, ease: "power3.inOut" }, 0.8)
        .from("[data-label]", { autoAlpha: 0, y: 12, duration: 0.9, stagger: 0.08 }, 1.0)
        .from("[data-statement] > *", { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.08 }, 0.9)
        .from("[data-pillar]", { autoAlpha: 0, y: 30, duration: 1, stagger: 0.09 }, 1.0)
        .from("[data-pillar-line]", { scaleX: 0, duration: 1.2, stagger: 0.09, ease: "power3.inOut" }, 1.0);
    },
    { scope: root, dependencies: [ready] }
  );

  // Scroll parallax + pointer depth.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-parallax='slow']", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-spin]", { rotate: 360, duration: 90, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
        gsap.to("[data-spin-rev]", { rotate: -360, duration: 140, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
        gsap.to("[data-float]", { y: -14, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });

      // Side-by-side layout only: the copy drifts and softens as the hero leaves.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1081px)", () => {
        gsap.to("[data-parallax='fast']", {
          yPercent: 12,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        // Spotlight follows the pointer; the visual itself stays fixed.
        const el = root.current!;
        const spot = el.querySelector<HTMLElement>("[data-spot]");
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          if (spot) {
            spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
            spot.style.setProperty("--my", `${e.clientY - r.top}px`);
          }
        };
        el.addEventListener("pointermove", onMove);
        return () => el.removeEventListener("pointermove", onMove);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.spot} data-spot />
        <div className={`${styles.blob} ${styles.blobA}`} />
        <div className={`${styles.blob} ${styles.blobB}`} />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy} data-parallax="fast">
          <p className={styles.eyebrow} data-hero-eyebrow>
            <span className={styles.dot} aria-hidden="true" />
            Science-Led Healthcare Strategy &amp; Communication
          </p>

          <SplitReveal as="h1" id="hero-title" className={styles.title} type="words" play={ready}>
            Turn Complex Healthcare Evidence Into <em className={styles.accent}>Clear, Credible</em> Action.
          </SplitReveal>

          <div className={styles.lead}>
            <p data-hero-copy>
              Covantum partners with life sciences, medtech, and digital health organizations to translate complex
              science into meaningful communication, strengthen market positioning, and build engagement with the
              healthcare audiences that matter.
            </p>
            <p data-hero-copy className={styles.leadSub}>
              We bring together scientific understanding, strategic thinking, and communication expertise to help
              healthcare organizations move forward with clarity and confidence.
            </p>
          </div>

          <div className={styles.ctas} data-hero-cta>
            <Cta href="/#contact">Discuss a Project</Cta>
            <Cta href="/#what-we-do" variant="outline">
              Explore Our Expertise
            </Cta>
          </div>
        </div>

        <div className={styles.visual} ref={visual} data-parallax="slow">
          <div className={styles.visualInner}>
            <svg className={styles.rings} viewBox="0 0 600 600" aria-hidden="true">
              <defs>
                <linearGradient id="hero-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#02224A" />
                  <stop offset="55%" stopColor="#0D7D7A" />
                  <stop offset="100%" stopColor="#40A7BF" />
                </linearGradient>
              </defs>
              <g>
                <g data-spin-rev>
                  <path data-ring d={hex(300, 300, 286)} className={styles.ringOuter} />
                </g>
              </g>
              <g>
                <g data-spin>
                  <path data-ring d={hex(300, 300, 228)} className={styles.ringDash} />
                  {Array.from({ length: 6 }, (_, i) => {
                    const a = (Math.PI / 3) * i - Math.PI / 2;
                    return (
                      <circle
                        key={i}
                        data-ring
                        cx={300 + 228 * Math.cos(a)}
                        cy={300 + 228 * Math.sin(a)}
                        r={i === 1 ? 5 : 3}
                        className={i === 1 ? styles.nodeGold : styles.node}
                      />
                    );
                  })}
                </g>
              </g>
              <g>
                <path data-ring d={hex(300, 300, 168)} className={styles.ringInner} />
              </g>
              {/* leader lines to the practice labels */}
              <g className={styles.leaders}>
                <path data-leader pathLength={1} d="M235 215 L160 140 L84 140" />
                <path data-leader pathLength={1} d="M365 215 L440 140 L516 140" />
                <path data-leader pathLength={1} d="M365 385 L440 460 L516 460" />
                <path data-leader pathLength={1} d="M235 385 L160 460 L84 460" />
              </g>
            </svg>

            <div className={styles.markWrap}>
              <div data-float>
                <Image
                  src="/covantum-mark.png"
                  alt=""
                  width={320}
                  height={320}
                  priority
                  className={styles.mark}
                  data-mark
                />
              </div>
            </div>

            {practices.map((p, i) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className={`${styles.label} ${styles[`label_${LABEL_POS[i]}`]}`}
                data-label
                onClick={(e) => {
                  if (scrollToId(p.id)) e.preventDefault();
                }}
              >
                <span className={styles.labelNum}>{p.num}</span>
                <span className={styles.labelText}>{p.title}</span>
                <span className={styles.labelShort} aria-hidden="true">
                  {p.short}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.statement} data-statement>
        <span>Precision Thinking</span>
        <span className={styles.connector} aria-hidden="true">
          <i />
          <b>
            <em />
          </b>
          <i />
        </span>
        <span className={styles.statementTeal}>Proven Outcomes</span>
      </div>

      <ul className={styles.pillars} aria-label="Our four supporting pillars">
        {pillars.map((p, i) => (
          <li key={p.title} className={styles.pillar} data-pillar>
            <span className={styles.pillarLine} data-pillar-line aria-hidden="true" />
            <span className={styles.pillarNum}>0{i + 1}</span>
            <h2 className={styles.pillarTitle}>{p.title}</h2>
            <p className={styles.pillarBody}>{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
