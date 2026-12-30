"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "./gsap";
import { Cta, Eyebrow, FadeUp, SplitReveal } from "./ui";
import { industries, practices, principles, steps } from "./content";
import styles from "./About.module.css";

const VALUES = ["Precision", "Trust", "Impact", "Integrity"];

const STATS = [
  { n: practices.length, label: "Complementary practices, one strategic partner" },
  { n: industries.length, label: "Healthcare segments we specialize in" },
  { n: principles.length, label: "Principles that guide every engagement" },
  { n: steps.length, label: "Steps from complexity to clarity" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Statement: words light up as you scroll through it.
        const statement = root.current!.querySelector<HTMLElement>("[data-scrub]")!;
        const split = SplitText.create(statement, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );

        // Values card: clip-path "image" reveal + inner parallax.
        gsap.fromTo(
          "[data-card]",
          { clipPath: "inset(18% 12% 18% 12% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: { trigger: "[data-card]", start: "top 90%", end: "top 35%", scrub: true },
          }
        );
        gsap.fromTo(
          "[data-card-inner]",
          { scale: 1.18, yPercent: 6 },
          {
            scale: 1,
            yPercent: -4,
            ease: "none",
            scrollTrigger: { trigger: "[data-card]", start: "top bottom", end: "bottom top", scrub: true },
          }
        );
        gsap.to("[data-card-spin]", { rotate: 360, duration: 60, repeat: -1, ease: "none", transformOrigin: "50% 50%" });

        // Counters.
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: "power3.out",
            snap: { v: 1 },
            onUpdate: () => {
              el.textContent = String(obj.v).padStart(2, "0");
            },
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className={styles.section} aria-labelledby="about-title">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <Eyebrow>About Covantum</Eyebrow>
          <SplitReveal as="h2" id="about-title" className={styles.title}>
            Healthcare Expertise. Strategic Thinking. <span className={styles.teal}>Communication That Matters.</span>
          </SplitReveal>
        </div>

        <p className={styles.statement} data-scrub>
          Covantum is a strategic healthcare advisory and communications firm built specifically for the healthcare
          ecosystem.
        </p>

        <div className={styles.cardCol}>
          <div className={styles.card} data-card>
            <div className={styles.cardInner} data-card-inner>
              <svg className={styles.cardLines} viewBox="0 0 400 400" aria-hidden="true" data-card-spin>
                <polygon points="200,20 356,110 356,290 200,380 44,290 44,110" />
                <polygon points="200,70 313,135 313,265 200,330 87,265 87,135" />
              </svg>
              <Image
                src="/covantum-mark.png"
                alt=""
                width={160}
                height={160}
                className={styles.cardMark}
                loading="lazy"
              />
            </div>
            <ul className={styles.values} aria-label="Our values">
              {VALUES.map((v, i) => (
                <li key={v} className={styles.value}>
                  <span className={styles.valueNum}>0{i + 1}</span>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.body}>
          <FadeUp>
            <p>
              Founded by healthcare professionals with experience across medical education, research, and digital
              media, we understand that healthcare communication requires more than conventional marketing expertise.
              It requires a deep understanding of science, stakeholders, and the decisions that shape the industry.
            </p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p>
              We bring these disciplines together to help healthcare organizations communicate complex information
              with clarity, establish meaningful differentiation, and engage the audiences that matter.
            </p>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className={styles.guided}>
              From scientific content and healthcare advisory to HCP engagement and digital strategy, our work is
              guided by <strong>precision</strong>, <strong>trust</strong>, <strong>impact</strong>, and{" "}
              <strong>integrity</strong>.
            </p>
          </FadeUp>
          <FadeUp delay={0.22} className={styles.bodyCta}>
            <Cta href="/about" variant="outline">
              Discover Covantum
            </Cta>
          </FadeUp>
        </div>
      </div>

      <ul className={styles.stats}>
        {STATS.map((s, i) => (
          <FadeUp as="li" key={s.label} delay={i * 0.08} className={styles.stat}>
            <span className={styles.statNum} data-count={s.n}>
              {String(s.n).padStart(2, "0")}
            </span>
            <span className={styles.statLabel}>{s.label}</span>
          </FadeUp>
        ))}
      </ul>
    </section>
  );
}
