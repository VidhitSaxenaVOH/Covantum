"use client";

import { useRef, useState } from "react";
import { Compass, Microscope, Stethoscope, MonitorSmartphone } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { practices } from "./content";
import { scrollToId } from "./scroll";
import { Cta, Eyebrow, FadeUp, SplitReveal, TextLink } from "./ui";
import styles from "./Practices.module.css";

const ICONS = [Compass, Microscope, Stethoscope, MonitorSmartphone];

export default function Practices() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      const bars = gsap.utils.toArray<HTMLElement>("[data-bar]");
      const triggers = panels.map((panel, i) =>
        ScrollTrigger.create({
          trigger: panel,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
          onUpdate: (self) => bars[i] && gsap.set(bars[i], { scaleY: self.progress }),
          onLeave: () => bars[i] && gsap.set(bars[i], { scaleY: 1 }),
          onLeaveBack: () => bars[i] && gsap.set(bars[i], { scaleY: 0 }),
        })
      );

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        panels.forEach((panel) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 75%", once: true } });
          tl.from(panel.querySelector("[data-num]"), { yPercent: 40, autoAlpha: 0, duration: 1.2, ease: "expo.out" })
            .from(panel.querySelector("[data-icon]"), { scale: 0, rotate: -30, duration: 0.9, ease: "back.out(2)" }, 0.1)
            .from(panel.querySelectorAll("[data-item]"), { x: -18, autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 0.35);
          // Big number drifts slower than the panel (parallax).
          gsap.to(panel.querySelector("[data-num]"), {
            yPercent: -30,
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
      return () => {
        triggers.forEach((t) => t.kill());
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <section id="what-we-do" ref={root} className={styles.section} aria-labelledby="practices-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.wrap}>
        <header className={styles.header}>
          <Eyebrow tone="light">Our Expertise</Eyebrow>
          <SplitReveal as="h2" id="practices-title" className={styles.title}>
            Integrated Healthcare Expertise. <span className={styles.accent}>One Strategic Partner.</span>
          </SplitReveal>
          <div className={styles.intro}>
            <FadeUp>
              <p>
                Healthcare challenges rarely exist in isolation. Scientific communication, market positioning,
                professional engagement, and digital visibility all contribute to how an organization is understood
                and perceived.
              </p>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className={styles.introStrong}>
                Covantum brings these capabilities together through four complementary practices.
              </p>
            </FadeUp>
          </div>
        </header>

        <div className={styles.layout}>
          <nav className={styles.index} aria-label="Practices">
            <ol>
              {practices.map((p, i) => (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    className={`${styles.indexLink} ${active === i ? styles.indexActive : ""}`}
                    aria-current={active === i ? "true" : undefined}
                    onClick={(e) => {
                      if (scrollToId(p.id)) e.preventDefault();
                    }}
                  >
                    <span className={styles.indexTrack} aria-hidden="true">
                      <span className={styles.indexBar} data-bar />
                    </span>
                    <span className={styles.indexNum}>{p.num}</span>
                    <span className={styles.indexTitle}>{p.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.panels}>
            {practices.map((p, i) => {
              const Icon = ICONS[i];
              return (
                <article
                  key={p.id}
                  id={p.id}
                  className={`${styles.panel} ${active === i ? styles.panelActive : ""}`}
                  data-panel
                  aria-labelledby={`${p.id}-title`}
                >
                  <span className={styles.bigNum} data-num aria-hidden="true">
                    {p.num}
                  </span>
                  <div className={styles.panelHead}>
                    <span className={styles.icon} data-icon aria-hidden="true">
                      <Icon size={26} strokeWidth={1.5} />
                    </span>
                    <span className={styles.panelNum}>{p.num}.</span>
                  </div>
                  <h3 id={`${p.id}-title`} className={styles.panelTitle}>
                    {p.title}
                  </h3>
                  <p className={styles.tagline}>{p.tagline}</p>
                  <p className={styles.body}>{p.body}</p>
                  <p className={styles.listLabel}>{p.listLabel}</p>
                  <ul className={styles.items}>
                    {p.items.map((item) => (
                      <li key={item} className={styles.item} data-item>
                        <span className={styles.bullet} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.panelCta}>
                    <TextLink href="/what-we-do" tone="light">
                      {p.cta}
                    </TextLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <FadeUp className={styles.sectionCta}>
          <Cta href="/what-we-do" variant="light">
            Explore All Our Services
          </Cta>
        </FadeUp>
      </div>
    </section>
  );
}
