import type Lenis from "lenis";

/** Single Lenis instance owned by <SmoothScroll />.
 *  All programmatic scroll actions go through this module so they never
 *  fight Lenis's internal scroll target. */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToElement(el: HTMLElement) {
  if (lenis) {
    lenis.scrollTo(el, { offset: -86, duration: 1.1 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.1 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function setScrollLocked(locked: boolean) {
  if (typeof document === "undefined") return;
  document.body.style.overflow = locked ? "hidden" : "";
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
}
