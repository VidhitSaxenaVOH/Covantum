"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
import { setLenis, scrollToId } from "./scroll";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import styles from "./LandingShell.module.css";

/**
 * Page-level motion setup for the home page: Lenis smooth scrolling driven by
 * GSAP's ticker (so ScrollTrigger stays in sync), a scroll-progress hairline,
 * the intro preloader and the custom cursor.
 */
export default function LandingShell({ children }: { children: React.ReactNode }) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Scroll progress hairline (scaleX only, no layout work).
    const bar = progressRef.current;
    const progress = bar
      ? ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
        })
      : null;

    // Honour a hash in the URL (e.g. /#industries from another page).
    const hash = window.location.hash.slice(1);
    const hashTimer = hash ? window.setTimeout(() => scrollToId(hash), 500) : 0;

    // Any other "#section" / "/#section" link on this page (e.g. the shared
    // footer) gets the same smooth, offset-aware scroll as the nav.
    const onDocClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const target = e.target as Element | null;
      // links in the mobile menu handle their own scroll after it closes
      if (target?.closest?.("[role='dialog']")) return;
      const a = target?.closest?.("a[href]");
      const href = a?.getAttribute("href") || "";
      const m = href.match(/^\/?#([\w-]+)$/);
      if (m && scrollToId(m[1])) e.preventDefault();
    };
    document.addEventListener("click", onDocClick, true);

    // Fonts/images change heights after load: recompute trigger positions.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.clearTimeout(hashTimer);
      document.removeEventListener("click", onDocClick, true);
      window.removeEventListener("load", refresh);
      progress?.kill();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <>
      <div className={styles.progress} aria-hidden="true">
        <div ref={progressRef} className={styles.progressBar} />
      </div>
      <Preloader />
      <Cursor />
      {children}
    </>
  );
}
