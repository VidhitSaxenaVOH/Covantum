"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";
import { industries } from "./content";
import { openInquiry, registerScrollResolver } from "./scroll";
import { Cta, Eyebrow, FadeUp, SplitReveal } from "./ui";
import IndustryArt from "./IndustryArt";
import styles from "./Industries.module.css";

export default function Industries() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the track and scroll the cards sideways.
      mm.add(
        "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pin = root.current!.querySelector<HTMLElement>("[data-pin]")!;
          const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
          const progress = root.current!.querySelector<HTMLElement>("[data-progress]");
          const distance = () => track.scrollWidth - window.innerWidth;

          const slide = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "center center",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onUpdate: (self) => progress && gsap.set(progress, { scaleX: self.progress }),
            },
          });

          // Let nav links (#industry-…) land on the right card inside the track.
          const unregister = registerScrollResolver((id) => {
            const card = track.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
            const st = slide.scrollTrigger;
            if (!card || !st) return null;
            const offset = card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2;
            return gsap.utils.clamp(st.start, st.end, st.start + offset);
          });

          gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 80%", toggleActions: "play none none reverse" },
            });
            tl.fromTo(card.querySelectorAll("[data-draw]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: 0.12, ease: "power2.inOut" })
              .from(card.querySelectorAll("[data-pop]"), { scale: 0, transformOrigin: "50% 50%", duration: 0.6, stagger: 0.05, ease: "back.out(3)" }, 0.6)
              .from(card.querySelectorAll("[data-area]"), { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" }, 0.2);
            // subtle inner parallax on the art while sliding
            gsap.fromTo(
              card.querySelector("[data-art]"),
              { xPercent: 10 },
              { xPercent: -10, ease: "none", scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true } }
            );
          });
          return unregister;
        }
      );

      // Tablet / mobile: vertical stack, draw on enter.
      mm.add(
        "(max-width: 1023px), (max-height: 699px)",
        () => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 75%", once: true } });
            tl.fromTo(card.querySelectorAll("[data-draw]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.1, ease: "power2.inOut" })
              .from(card.querySelectorAll("[data-pop]"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.05, ease: "back.out(3)" }, 0.5);
          });
        }
      );
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="industries" ref={root} className={styles.section} aria-labelledby="industries-title">
      <div className={styles.wrap}>
        <header className={styles.header}>
          <Eyebrow>Industries We Support</Eyebrow>
          <SplitReveal as="h2" id="industries-title" className={styles.title}>
            Specialized Expertise for <span className={styles.teal}>Organizations Shaping Healthcare.</span>
          </SplitReveal>
          <FadeUp className={styles.intro}>
            <p>
              Every healthcare segment faces different challenges. From communicating clinical evidence to
              establishing market credibility, the right strategy starts with understanding the audience and its
              needs.
            </p>
          </FadeUp>
        </header>
      </div>

      <div className={styles.pin} data-pin>
        <div className={styles.track} data-track>
          <div className={styles.leadCard}>
            <p className={styles.leadText}>
              Covantum works with organizations across the healthcare and life sciences ecosystem.
            </p>
            <p className={styles.leadNote}>
              Including pharmaceutical companies and established life sciences organizations.
            </p>
            <span className={styles.hint} aria-hidden="true">
              <span className={styles.hintLine} />
              Scroll to explore
            </span>
          </div>

          {industries.map((ind) => (
            <article key={ind.id} id={ind.id} className={styles.card} data-card aria-labelledby={`${ind.id}-title`}>
              <div className={styles.cardText}>
                <span className={styles.cardNum}>{ind.num}</span>
                <h3 id={`${ind.id}-title`} className={styles.cardTitle}>
                  {ind.title}
                </h3>
                <p className={styles.cardTag}>{ind.tagline}</p>
                <p className={styles.cardBody}>{ind.body}</p>
                <p className={styles.areasLabel}>Areas of support</p>
                <ul className={styles.areas}>
                  {ind.items.map((a) => (
                    <li key={a} data-area>
                      {a}
                    </li>
                  ))}
                </ul>
                <div className={styles.cardCta}>
                  <Cta onClick={() => openInquiry({ organizationType: ind.orgType })}>{ind.cta}</Cta>
                </div>
              </div>
              <div className={styles.cardArt}>
                <IndustryArt kind={ind.art} className={styles.art} />
              </div>
            </article>
          ))}
        </div>
        <div className={styles.progress} aria-hidden="true">
          <span data-progress />
        </div>
      </div>
    </section>
  );
}
