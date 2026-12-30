"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "./gsap";
import { handleAnchorClick } from "./scroll";
import styles from "./ui.module.css";

/* ------------------------------------------------------------------ */
/* SplitReveal: masked line/word reveal (GSAP SplitText) on scroll.    */
/* ------------------------------------------------------------------ */

interface SplitRevealProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** "lines" slides whole lines up; "words" staggers word by word; "chars" per character. */
  type?: "lines" | "words" | "chars";
  delay?: number;
  /** Start immediately instead of on scroll (used in the hero after the intro). */
  play?: boolean | null;
  id?: string;
}

export function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  type = "words",
  delay = 0,
  play = null,
  id,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }
      // Manual play mode waits until play becomes true.
      if (play === false) {
        gsap.set(el, { autoAlpha: 0 });
        return;
      }
      gsap.set(el, { autoAlpha: 1 });
      const split = SplitText.create(el, {
        type: type === "lines" ? "lines" : type === "chars" ? "words,chars" : "lines,words",
        mask: type === "lines" ? "lines" : type === "chars" ? "words" : "lines",
        autoSplit: true,
        onSplit(self) {
          const targets = type === "lines" ? self.lines : type === "chars" ? self.chars : self.words;
          return gsap.from(targets, {
            yPercent: 115,
            rotate: type === "lines" ? 0 : 4,
            duration: type === "chars" ? 0.9 : 1.1,
            ease: "expo.out",
            stagger: type === "chars" ? 0.018 : type === "words" ? 0.045 : 0.1,
            delay,
            scrollTrigger: play === true ? undefined : { trigger: el, start: "top 88%", once: true },
          });
        },
      });
      return () => split.revert();
    },
    { dependencies: [play], scope: ref }
  );

  return (
    <Tag ref={ref} className={`${styles.split} ${className ?? ""}`} id={id}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* FadeUp: simple staggered entrance for blocks (Framer Motion).        */
/* ------------------------------------------------------------------ */

export function FadeUp({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "p" | "article";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/* ------------------------------------------------------------------ */
/* Eyebrow: section label with the brand's gold dot + hairline.         */
/* ------------------------------------------------------------------ */

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <FadeUp className={`${styles.eyebrow} ${tone === "light" ? styles.eyebrowLight : ""}`} y={12}>
      <span className={styles.eyebrowDot} aria-hidden="true" />
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span>{children}</span>
    </FadeUp>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic CTA button (link or button).                               */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "outline" | "light" | "ghostLight";

interface CtaProps {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  icon?: boolean;
}

export function Cta({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  disabled,
  className,
  icon = true,
}: CtaProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = (
    <>
      <span className={styles.ctaFill} aria-hidden="true" />
      <span className={styles.ctaLabel}>
        <span className={styles.ctaText} data-text={typeof children === "string" ? children : undefined}>
          <span className={styles.ctaRoll}>{children}</span>
        </span>
        {icon && (
          <span className={styles.ctaIcon} aria-hidden="true">
            <ArrowUpRight size={16} strokeWidth={2} />
            <ArrowUpRight size={16} strokeWidth={2} />
          </span>
        )}
      </span>
    </>
  );

  const cls = `${styles.cta} ${styles[variant]} ${className ?? ""}`;
  const style = { x: sx, y: sy };

  if (href) {
    const isAnchor = href.startsWith("#") || href.startsWith("/#");
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    return (
      <motion.span style={style} className={styles.ctaWrap} onPointerMove={onMove} onPointerLeave={reset}>
        {isExternal ? (
          <a href={href} className={cls}>
            {inner}
          </a>
        ) : (
          <Link
            href={href}
            className={cls}
            onClick={(e) => {
              if (isAnchor) handleAnchorClick(e);
              onClick?.();
            }}
          >
            {inner}
          </Link>
        )}
      </motion.span>
    );
  }
  return (
    <motion.span style={style} className={styles.ctaWrap} onPointerMove={onMove} onPointerLeave={reset}>
      <button type={type} className={cls} onClick={onClick} disabled={disabled}>
        {inner}
      </button>
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Text link with an animated underline.                               */
/* ------------------------------------------------------------------ */

export function TextLink({
  href,
  children,
  onClick,
  tone = "dark",
}: {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  tone?: "dark" | "light";
}) {
  const cls = `${styles.textLink} ${tone === "light" ? styles.textLinkLight : ""}`;
  const body = (
    <>
      <span>{children}</span>
      <ArrowUpRight size={16} aria-hidden="true" className={styles.textLinkIcon} />
    </>
  );
  if (!href) {
    return (
      <button type="button" className={cls} onClick={onClick}>
        {body}
      </button>
    );
  }
  return (
    <Link
      href={href}
      className={cls}
      onClick={(e) => {
        if (href.startsWith("#") || href.startsWith("/#")) handleAnchorClick(e);
        onClick?.();
      }}
    >
      {body}
    </Link>
  );
}

/** Re-measure ScrollTriggers once (e.g. after an accordion/tab changes height). */
export function refreshTriggers() {
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
