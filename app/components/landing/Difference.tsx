"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";
import { principles } from "./content";
import { Cta, Eyebrow, FadeUp, SplitReveal } from "./ui";
import { logosRow1, logosRow2 } from "../ClientMarquee";
import styles from "./Difference.module.css";

function LogoRow({ logos, reverse }: { logos: { id: number; src: string; alt: string }[]; reverse?: boolean }) {
  return (
    <div className={styles.logoRow}>
      <div className={`${styles.logoTrack} ${reverse ? styles.logoTrackReverse : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.logoList} aria-hidden={copy === 1 ? true : undefined}>
            {logos.map((logo) => (
              <li key={logo.id} className={styles.logoTile}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={copy === 0 ? logo.alt : ""}
                  loading="lazy"
                  decoding="async"
                  className={styles.logoImg}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Difference() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-quad]", start: "top 75%", once: true } });
        tl.from("[data-hline]", { scaleX: 0, duration: 1.4, ease: "expo.inOut" })
          .from("[data-vline]", { scaleY: 0, duration: 1.4, ease: "expo.inOut" }, 0.1)
          .from("[data-cell]", { autoAlpha: 0, y: 30, duration: 1, stagger: 0.12, ease: "expo.out" }, 0.4);
      });

      // Pointer spotlight inside each principle cell.
      const cells = gsap.utils.toArray<HTMLElement>("[data-cell]");
      const handlers = cells.map((cell) => {
        const fn = (e: PointerEvent) => {
          const r = cell.getBoundingClientRect();
          cell.style.setProperty("--x", `${e.clientX - r.left}px`);
          cell.style.setProperty("--y", `${e.clientY - r.top}px`);
        };
        cell.addEventListener("pointermove", fn);
        return () => cell.removeEventListener("pointermove", fn);
      });
      return () => {
        handlers.forEach((off) => off());
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section id="why-covantum" ref={root} className={styles.section} aria-labelledby="why-title">
      <div className={styles.dark}>
        <div className={styles.wrap}>
          <header className={styles.header}>
            <Eyebrow tone="light">The Covantum Difference</Eyebrow>
            <SplitReveal as="h2" id="why-title" className={styles.title} type="chars">
              Credibility Is Built on Precision.
            </SplitReveal>
            <div className={styles.intro}>
              <FadeUp>
                <p>
                  Healthcare communication carries responsibility. Every message, recommendation, and engagement
                  initiative must reflect the complexity of the science and the expectations of the audience.
                </p>
              </FadeUp>
              <FadeUp delay={0.08}>
                <p className={styles.introStrong}>Our approach is guided by four principles.</p>
              </FadeUp>
            </div>
          </header>

          <div className={styles.quad} data-quad>
            <span className={styles.hline} data-hline aria-hidden="true" />
            <span className={styles.vline} data-vline aria-hidden="true" />
            {principles.map((p, i) => (
              <div key={p.title} className={styles.cell} data-cell>
                <span className={styles.cellNum}>
                  <i aria-hidden="true" />0{i + 1}
                </span>
                <h3 className={styles.cellTitle}>{p.title}</h3>
                <p className={styles.cellBody}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.trust}>
        <div className={styles.wrap}>
          <div className={styles.trustHead}>
            <SplitReveal as="h3" className={styles.trustTitle} type="lines">
              Expertise You Can Understand. <span className={styles.teal}>Processes You Can Trust.</span>
            </SplitReveal>
            <FadeUp className={styles.trustCta}>
              <Cta href="/#approach" variant="outline">
                Learn More About Our Approach
              </Cta>
            </FadeUp>
          </div>
          <p className={styles.trustLabel}>Organizations our team has worked with</p>
        </div>
        <div className={styles.logos}>
          <LogoRow logos={logosRow1} />
          <LogoRow logos={logosRow2} reverse />
        </div>
      </div>
    </section>
  );
}
