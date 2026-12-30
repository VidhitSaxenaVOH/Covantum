"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowUpRight, Mail, Phone } from "lucide-react";
import { ScrollTrigger } from "./gsap";
import { getLenis, scrollToId } from "./scroll";
import { industries, practices } from "./content";
import { Cta } from "./ui";
import styles from "./SiteNav.module.css";

interface SubItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
}

interface NavItem {
  label: string;
  /** in-page section id, or a route */
  section?: string;
  href?: string;
  children?: SubItem[];
}

const NAV: NavItem[] = [
  { label: "Home", section: "top" },
  { label: "What We Do", section: "what-we-do", children: practices.map((p) => ({ ...p })) },
  { label: "Industries", section: "industries", children: industries.map((i) => ({ ...i })) },
  { label: "Our Approach", section: "approach" },
  { label: "Insights", section: "insights" },
  { label: "About Us", href: "/about" },
];

const SECTIONS = ["top", "what-we-do", "industries", "approach", "insights"];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeTimer = useRef<number>(0);
  const menuId = useId();

  // Header state from scroll position/direction.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 420);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section highlight.
  useEffect(() => {
    const triggers = SECTIONS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActive(id),
      });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, []);

  // Mobile menu: lock scroll + Escape to close.
  useEffect(() => {
    const lenis = getLenis();
    if (menuOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setOpen(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Close the desktop menu above the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1081px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(null);
    if (!document.getElementById(id)) {
      setMenuOpen(false);
      return; // not on this page: let the link navigate
    }
    e.preventDefault();
    if (menuOpen) {
      // Close first: re-enabling Lenis resets any scroll already in flight.
      setMenuOpen(false);
      window.setTimeout(() => scrollToId(id), 60);
    } else {
      scrollToId(id);
    }
  };

  const openDrop = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const closeDrop = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${menuOpen ? styles.menuOpen : ""} ${hidden && !menuOpen && !open ? styles.hidden : ""}`}
      >
        <div className={styles.bar}>
          <Link href="/" className={styles.logo} onClick={go("top")} aria-label="Covantum home">
            <Image src="/cov_logo.png" alt="Covantum" width={172} height={60} priority />
          </Link>

          <nav className={styles.desktop} aria-label="Main">
            <ul className={styles.list}>
              {NAV.map((item) => {
                const isActive = item.section === active;
                const isOpen = open === item.label;
                return (
                  <li
                    key={item.label}
                    className={styles.item}
                    onMouseEnter={item.children ? () => openDrop(item.label) : undefined}
                    onMouseLeave={item.children ? closeDrop : undefined}
                    onBlur={
                      item.children
                        ? (e) => {
                            if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
                          }
                        : undefined
                    }
                  >
                    <Link
                      href={item.href ?? `/#${item.section}`}
                      className={`${styles.link} ${item.children ? styles.linkHasCaret : ""} ${isActive ? styles.linkActive : ""}`}
                      onClick={item.section ? go(item.section) : undefined}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className={styles.pill}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className={styles.linkText}>{item.label}</span>
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        className={styles.caret}
                        aria-expanded={isOpen}
                        aria-controls={`${menuId}-${item.label}`}
                        aria-label={`${item.label} menu`}
                        onClick={() => setOpen(isOpen ? null : item.label)}
                      >
                        <ChevronDown size={14} className={isOpen ? styles.caretOpen : ""} />
                      </button>
                    )}

                    {item.children && (
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            id={`${menuId}-${item.label}`}
                            className={styles.drop}
                            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <ul className={styles.dropList}>
                              {item.children.map((c, i) => (
                                <motion.li
                                  key={c.id}
                                  initial={reduce ? false : { opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.04 * i + 0.05, duration: 0.35 }}
                                >
                                  <Link href={`/#${c.id}`} className={styles.dropLink} onClick={go(c.id)}>
                                    <span className={styles.dropNum}>{c.num}</span>
                                    <span className={styles.dropText}>
                                      <span className={styles.dropTitle}>{c.title}</span>
                                      <span className={styles.dropTag}>{c.tagline}</span>
                                    </span>
                                    <ArrowUpRight size={16} className={styles.dropIcon} aria-hidden="true" />
                                  </Link>
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <span className={styles.ctaDesktop}>
              <Cta href="/#contact">Discuss a Project</Cta>
            </span>
            <button
              type="button"
              className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
              aria-expanded={menuOpen}
              aria-controls={`${menuId}-mobile`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={`${menuId}-mobile`}
            className={styles.mobile}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className={styles.mobileInner}>
              <ul className={styles.mobileList}>
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={reduce ? false : { opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href ?? `/#${item.section}`}
                      className={`${styles.mobileLink} ${item.section === active ? styles.mobileLinkActive : ""}`}
                      onClick={item.section ? go(item.section) : () => setMenuOpen(false)}
                    >
                      <span className={styles.mobileNum}>0{i + 1}</span>
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className={styles.mobileSub}>
                        {item.children.map((c) => (
                          <Link key={c.id} href={`/#${c.id}`} onClick={go(c.id)}>
                            {c.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className={styles.mobileFoot}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <Cta
                  variant="light"
                  onClick={() => {
                    setMenuOpen(false);
                    window.setTimeout(() => scrollToId("contact"), 60);
                  }}
                >
                  Discuss a Project
                </Cta>
                <a href="mailto:contact@covantum.com" className={styles.mobileContact}>
                  <Mail size={16} aria-hidden="true" /> contact@covantum.com
                </a>
                <a href="tel:+919599193575" className={styles.mobileContact}>
                  <Phone size={16} aria-hidden="true" /> +91 95991 93575
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
