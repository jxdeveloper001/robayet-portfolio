import type Lenis from "lenis";

/** The one Lenis instance, owned by <SmoothScroll/>. Code that needs to
 *  scroll (e.g. opening a project dialog and jumping to its section)
 *  goes through here — a raw scrollIntoView/scrollTo fights Lenis's
 *  internal scroll target and gets pulled back. */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToElement(el: HTMLElement) {
  if (lenis) {
    lenis.scrollTo(el, { offset: -70, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
