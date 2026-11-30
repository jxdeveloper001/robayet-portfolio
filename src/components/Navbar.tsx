"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

const SECTION_IDS = ["home", "skills", "projects", "achievements", "contact"] as const;
type SectionId = (typeof SECTION_IDS)[number];

interface PillGeometry {
  left: number;
  width: number;
  visible: boolean;
  ready: boolean;
}

function HeaderCircuitDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
      {/* Left mechanical circuit wing (Reference 01 composition) — wide viewports */}
      <svg
        viewBox="0 0 156 36"
        fill="none"
        className="absolute top-1/2 right-[calc(100%+10px)] hidden h-[30px] w-[112px] -translate-y-1/2 lg:block xl:w-[144px]"
      >
        {/* Parallel diagonal hatch markings (left cluster) */}
        <g fill="#16bceb" opacity="0.7">
          <path d="M8 21.5h4.2l4.8 7.5h-4.2z" />
          <path d="M14.5 21.5h4.2l4.8 7.5h-4.2z" />
          <path d="M21 21.5h4.2l4.8 7.5h-4.2z" />
        </g>
        {/* Second parallel diagonal hatch cluster */}
        <g fill="#073bbd" opacity="0.5">
          <path d="M33 21.5h4l4.6 7.5h-4z" />
          <path d="M39.2 21.5h4l4.6 7.5h-4z" />
          <path d="M45.4 21.5h4l4.6 7.5h-4z" />
        </g>

        {/* Outer stepped circuit trace leading toward the nav bar */}
        <path
          d="M5 13.5H108L121 26.5H146"
          stroke="#16bceb"
          strokeOpacity="0.68"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Gentle traveling signal pulse along the outer path */}
        <path
          d="M5 13.5H108L121 26.5H146"
          stroke="#073bbd"
          strokeOpacity="0.85"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="header-circuit-signal"
        />

        {/* Parallel lower sub-trace with hollow connection node */}
        <path
          d="M64 21.5H116"
          stroke="#073bbd"
          strokeOpacity="0.45"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle
          cx="60.5"
          cy="21.5"
          r="3.2"
          fill="#ffffff"
          stroke="#073bbd"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        {/* Primary terminal ring near nav bar (softly breathing) */}
        <circle
          cx="149.5"
          cy="26.5"
          r="3.4"
          fill="#ffffff"
          stroke="#16bceb"
          strokeWidth="1.7"
          className="header-circuit-node"
        />
      </svg>

      {/* Right mechanical circuit wing (asymmetrical mirror of Reference 01) */}
      <svg
        viewBox="0 0 156 36"
        fill="none"
        className="absolute top-1/2 left-[calc(100%+10px)] hidden h-[30px] w-[112px] -translate-y-1/2 lg:block xl:w-[144px]"
      >
        {/* Parallel diagonal hatch markings (outer right) */}
        <g fill="#16bceb" opacity="0.7">
          <path d="M148 14.5h-4.2l-4.8-7.5h4.2z" />
          <path d="M141.5 14.5h-4.2l-4.8-7.5h4.2z" />
          <path d="M135 14.5h-4.2l-4.8-7.5h4.2z" />
        </g>
        <g fill="#073bbd" opacity="0.5">
          <path d="M123 14.5h-4l-4.6-7.5h4z" />
          <path d="M116.8 14.5h-4l-4.6-7.5h4z" />
          <path d="M110.6 14.5h-4l-4.6-7.5h4z" />
        </g>

        {/* Outer mirrored stepped circuit trace */}
        <path
          d="M151 22.5H48L35 9.5H10"
          stroke="#16bceb"
          strokeOpacity="0.68"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M151 22.5H48L35 9.5H10"
          stroke="#073bbd"
          strokeOpacity="0.85"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animationDelay: "-2.1s" }}
          className="header-circuit-signal"
        />

        {/* Parallel upper sub-trace + hollow node */}
        <path
          d="M92 14.5H40"
          stroke="#073bbd"
          strokeOpacity="0.45"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle
          cx="95.5"
          cy="14.5"
          r="3.2"
          fill="#ffffff"
          stroke="#073bbd"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <circle
          cx="6.5"
          cy="9.5"
          r="3.4"
          fill="#ffffff"
          stroke="#16bceb"
          strokeWidth="1.7"
          style={{ animationDelay: "-1.6s" }}
          className="header-circuit-node"
        />
      </svg>

      {/* Perimeter rim micro-traces (visible cleanly at all screen sizes, tucked outside content) */}
      <svg
        viewBox="0 0 92 14"
        fill="none"
        className="absolute -top-2.5 left-7 h-[12px] w-[78px] sm:left-10 sm:w-[88px]"
      >
        <g fill="#16bceb" opacity="0.65">
          <path d="M2 8.5h2.8l2.6-4.5H4.6z" />
          <path d="M7.5 8.5h2.8l2.6-4.5h-2.8z" />
          <path d="M13 8.5h2.8l2.6-4.5h-2.8z" />
        </g>
        <path
          d="M22 4.5H68L74 9.5H85"
          stroke="#073bbd"
          strokeOpacity="0.45"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="87.5" cy="9.5" r="2.2" fill="#ffffff" stroke="#16bceb" strokeWidth="1.4" />
      </svg>

      <svg
        viewBox="0 0 92 14"
        fill="none"
        className="absolute right-7 -bottom-2.5 h-[12px] w-[78px] sm:right-10 sm:w-[88px]"
      >
        <circle cx="4.5" cy="4.5" r="2.2" fill="#ffffff" stroke="#16bceb" strokeWidth="1.4" />
        <path
          d="M7 4.5H18L24 9.5H70"
          stroke="#073bbd"
          strokeOpacity="0.45"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g fill="#16bceb" opacity="0.65">
          <path d="M75 9.5h2.8L80.4 5h-2.8z" />
          <path d="M80.5 9.5h2.8L85.9 5h-2.8z" />
          <path d="M86 9.5h2.8L91.4 5h-2.8z" />
        </g>
      </svg>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const [pill, setPill] = useState<PillGeometry>({ left: 0, width: 0, visible: false, ready: false });

  const trackRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const manualTargetRef = useRef<{ id: SectionId; until: number } | null>(null);

  const measurePill = useCallback((sectionId: SectionId) => {
    const track = trackRef.current;
    const target = linkRefs.current[sectionId];
    if (!track || !target) return;
    const trackRect = track.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextLeft = Math.round((targetRect.left - trackRect.left - track.clientLeft) * 100) / 100;
    const nextWidth = Math.round(targetRect.width * 100) / 100;
    if (nextWidth <= 0) return;

    setPill((prev) => {
      if (prev.visible && prev.left === nextLeft && prev.width === nextWidth) {
        return prev;
      }
      return {
        left: nextLeft,
        width: nextWidth,
        visible: true,
        ready: prev.ready,
      };
    });
  }, []);

  useLayoutEffect(() => {
    measurePill(active);
  }, [active, measurePill]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setPill((prev) => (prev.ready ? prev : { ...prev, ready: true }));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleResize = () => measurePill(active);
    const ro = new ResizeObserver(() => measurePill(active));
    ro.observe(track);
    window.addEventListener("resize", handleResize);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => measurePill(active)).catch(() => {});
    }
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [active, measurePill]);

  useEffect(() => {
    let rafId = 0;

    const computeScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 24);

      const lock = manualTargetRef.current;
      const now = performance.now();

      let nextActive: SectionId = "home";
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 28) {
        nextActive = "contact";
      } else if (y < 72) {
        nextActive = "home";
      } else {
        const triggerY = window.innerHeight * 0.36;
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= triggerY) {
            nextActive = id;
          }
        }
      }

      if (lock) {
        if (nextActive === lock.id || now >= lock.until) {
          manualTargetRef.current = null;
        } else {
          return;
        }
      }

      setActive((prev) => (prev === nextActive ? prev : nextActive));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(computeScrollState);
    };

    computeScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavClick = (id: SectionId, closeMenu = false) => {
    manualTargetRef.current = { id, until: performance.now() + 950 };
    setActive(id);
    if (closeMenu) setOpen(false);
  };

  return (
    <header className="boot-nav pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-3.5">
      {/* Compact floating Liquid Glass pill nav framed by custom blue circuit decorations */}
      <div
        className={`relative mx-auto w-[min(860px,calc(100%-0.5rem))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "-translate-y-0.5" : "translate-y-0"
        }`}
      >
        <HeaderCircuitDecor />

        <nav
          className={`liquid-header pointer-events-auto relative flex h-[56px] items-center justify-between gap-2 overflow-hidden rounded-full px-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-4 ${
            scrolled ? "is-scrolled" : ""
          }`}
          aria-label="Main navigation"
        >
          <a
            href="#home"
            onClick={() => handleNavClick("home")}
            className="group relative z-10 flex shrink-0 items-center gap-2.5"
            aria-label="Robayet Hossain — home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-royal font-display text-[13px] font-bold tracking-wider text-white shadow-[0_4px_10px_rgba(7,59,189,0.28)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:bg-navy">
              {SITE.monogram}
            </span>
            <span className="font-display text-[13.5px] font-bold tracking-[0.13em] whitespace-nowrap text-navy transition-colors duration-300 group-hover:text-royal">
              ROBAYET HOSSAIN
            </span>
          </a>

          {/* Segmented frosted track with single continuously sliding white Liquid Glass capsule */}
          <ul
            ref={trackRef}
            className="liquid-nav-track relative z-10 hidden items-center rounded-full p-1 lg:flex"
          >
            <li
              aria-hidden="true"
              className="liquid-active-pill pointer-events-none absolute top-1 bottom-1 left-0 rounded-full"
              style={{
                width: pill.width,
                transform: `translate3d(${pill.left}px, 0, 0)`,
                opacity: pill.visible ? 1 : 0,
                transition: pill.ready
                  ? "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), width 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease"
                  : "none",
              }}
            />
            {NAV_LINKS.map((l) => {
              const id = l.href.slice(1) as SectionId;
              const isActive = active === id;
              return (
                <li key={l.href}>
                  <a
                    ref={(el) => {
                      linkRefs.current[id] = el;
                    }}
                    href={l.href}
                    onClick={() => handleNavClick(id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`btn-press relative inline-flex items-center justify-center rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "font-semibold text-navy"
                        : "font-medium text-navy/70 hover:bg-white/55 hover:text-royal hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="relative z-10 flex shrink-0 items-center gap-2.5">
            <a
              href="#contact"
              onClick={() => handleNavClick("contact")}
              className="btn-press group hidden items-center gap-1.5 rounded-full bg-royal px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-white shadow-[0_6px_16px_rgba(7,59,189,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-navy sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="btn-press flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-navy/15 bg-white/50 text-navy transition-all duration-300 hover:border-royal/40 hover:bg-white/80 hover:text-royal lg:hidden"
            >
              {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="liquid-dropdown pointer-events-auto mt-2 rounded-[24px] lg:hidden">
            <ul className="space-y-1 px-4 py-3.5">
              {NAV_LINKS.map((l) => {
                const id = l.href.slice(1) as SectionId;
                const isActive = active === id;
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => handleNavClick(id, true)}
                      aria-current={isActive ? "true" : undefined}
                      className={`btn-press block rounded-full px-4 py-2.5 text-[15px] transition-all duration-300 ${
                        isActive
                          ? "liquid-active-pill font-semibold text-navy"
                          : "font-medium text-navy/80 hover:bg-white/60 hover:text-royal"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => handleNavClick("contact", true)}
                  className="btn-press block rounded-full bg-royal px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_8px_18px_rgba(7,59,189,0.28)]"
                >
                  Let&apos;s Connect
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
