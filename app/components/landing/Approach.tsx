"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { steps } from "./content";
import { Cta, Eyebrow, FadeUp, SplitReveal } from "./ui";
import styles from "./Approach.module.css";

export default function Approach() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const timeline = root.current!.querySelector<HTMLElement>("[data-timeline]")!;
      const fill = root.current!.querySelector<HTMLElement>("[data-fill]")!;
      const items = gsap.utils.toArray<HTMLElement>("[data-step]");

      // Line fill follows scroll.
      const lineST = ScrollTrigger.create({
        trigger: timeline,
        start: "top 60%",
        end: "bottom 60%",
        onUpdate: (self) => gsap.set(fill, { scaleY: self.progress }),
      });

      // Each step lights up when the line reaches its node.
      const stepSTs = items.map((item) =>
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          toggleClass: { targets: item, className: styles.reached },
        })
      );

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        items.forEach((item) => {
          const side = item.dataset.side === "right" ? 1 : -1;
          gsap.from(item.querySelector("[data-card]"), {
            x: 50 * side,
            autoAlpha: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: item, start: "top 78%", once: true },
          });
          gsap.from(item.querySelector("[data-ghost]"), {
            yPercent: 60,
            ease: "none",
            scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
      return () => {
        lineST.kill();
        stepSTs.forEach((s) => s.kill());
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section id="approach" ref={root} className={styles.section} aria-labelledby="approach-title">
      <div className={styles.wrap}>
        <header className={styles.header}>
          <Eyebrow>How We Work</Eyebrow>
          <SplitReveal as="h2" id="approach-title" className={styles.title}>
            A Structured Path From <span className={styles.teal}>Complexity to Clarity.</span>
          </SplitReveal>
          <FadeUp className={styles.intro}>
            <p>
              We combine scientific understanding, strategic thinking, and effective communication through a
              collaborative approach designed around your objectives.
            </p>
          </FadeUp>
        </header>

        <div className={styles.timelineWrap} data-timeline>
          <span className={styles.rail} aria-hidden="true">
            <span className={styles.fill} data-fill />
          </span>
          <ol className={styles.timeline}>
          {steps.map((s, i) => (
            <li
              key={s.num}
              className={`${styles.step} ${i % 2 ? styles.right : styles.left}`}
              data-step
              data-side={i % 2 ? "right" : "left"}
            >
              <span className={styles.node} aria-hidden="true">
                <svg viewBox="0 0 40 46">
                  <polygon points="20,1.5 38.5,12 38.5,34 20,44.5 1.5,34 1.5,12" />
                </svg>
                <b>{s.num}</b>
              </span>
              <span className={styles.ghost} data-ghost aria-hidden="true">
                {s.num}
              </span>
              <div className={styles.card} data-card>
                <span className={styles.stepLabel}>Step {s.num}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepBody}>{s.body}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>

        <div className={styles.closing}>
          <SplitReveal as="p" className={styles.closingText} type="lines">
            Every engagement is different. Our commitment to <span className={styles.teal}>precision</span>,{" "}
            <span className={styles.teal}>collaboration</span>, and{" "}
            <span className={styles.teal}>meaningful outcomes</span> remains consistent.
          </SplitReveal>
          <FadeUp>
            <Cta href="/about">Explore Our Approach</Cta>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
