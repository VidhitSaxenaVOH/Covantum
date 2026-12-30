"use client";

import type Lenis from "lenis";

// One Lenis instance for the home page, shared with the components that
// need to scroll programmatically (nav links, CTAs).
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

export const NAV_OFFSET = -84;

// Sections with non-vertical layouts (the pinned horizontal industries track)
// can tell us the scroll position that brings an element into view.
type Resolver = (id: string) => number | null;
const resolvers = new Set<Resolver>();

export function registerScrollResolver(fn: Resolver) {
  resolvers.add(fn);
  return () => {
    resolvers.delete(fn);
  };
}

/** Smooth-scrolls to an element id on this page. Returns false if it is not here. */
export function scrollToId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  for (const fn of resolvers) {
    const y = fn(id);
    if (y !== null) {
      if (lenis) lenis.scrollTo(y, { duration: 1.4, force: true });
      else window.scrollTo({ top: y, behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
      return true;
    }
  }
  if (lenis) {
    // force: also works while Lenis is paused (e.g. mobile menu open)
    lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.4, force: true });
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }
  history.replaceState(null, "", `#${id}`);
  return true;
}

/** Click handler for in-page anchor links ("#section"). */
export function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute("href") || "";
  const hash = href.startsWith("#") ? href.slice(1) : href.startsWith("/#") ? href.slice(2) : "";
  if (!hash) return;
  if (scrollToId(hash)) e.preventDefault();
}

export interface InquiryPrefill {
  organizationType?: string;
  areaOfInterest?: string;
}

export const PREFILL_EVENT = "covantum:prefill";

/** Scrolls to the inquiry form and pre-selects the given options. */
export function openInquiry(prefill: InquiryPrefill = {}) {
  window.dispatchEvent(new CustomEvent<InquiryPrefill>(PREFILL_EVENT, { detail: prefill }));
  scrollToId("contact");
}
