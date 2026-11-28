"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";

/** Scroll-reveal wrapper: fades/slides content in once when it enters view.
 *  `from` picks the entrance direction — up (default), left, right, scale, tilt. */
export function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  from?: "up" | "left" | "right" | "scale" | "tilt";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const variant =
    from === "left"
      ? "reveal-left"
      : from === "right"
        ? "reveal-right"
        : from === "scale"
          ? "reveal-scale"
          : from === "tilt"
            ? "reveal-tilt"
            : "";

  return (
    <div
      ref={ref}
      className={`reveal ${variant} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Scroll parallax: the child drifts vertically as the page scrolls.
 *  `speed` is the fraction of the scroll offset applied (0.05–0.25 typical).
 *  Disabled under prefers-reduced-motion. */
export function Parallax({
  children,
  speed = 0.12,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(offset * speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Dotted grid pattern, like the video's cyan dot grids. */
export function Dots({ className = "", tone = "cyan" }: { className?: string; tone?: "cyan" | "royal" | "white" }) {
  const toneCls = tone === "royal" ? "dots-royal" : tone === "white" ? "dots-white" : "dots-cyan";
  return <div aria-hidden="true" className={`${toneCls} ${className}`} />;
}

/** Soft morphing pastel blob, like the video's background shapes. */
export function Blob({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`anim-blob bg-lightcyan ${className}`} />;
}

/** Thin hand-drawn curved connector line (video style).
 *  Draws itself when its ancestor .reveal becomes visible. */
export function CurvedLoop({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 300 220"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        className="draw-path"
        d="M12 190 C 60 120, 40 60, 110 78 S 190 190, 150 120 S 230 20, 288 60"
        stroke="#071C49"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="190" r="3.5" fill="#16BCEB" className="node-pulse" />
      <circle cx="288" cy="60" r="3.5" fill="#073BBD" className="node-pulse" />
    </svg>
  );
}

/**
 * One of the user-supplied decor JPGs (circuit art, hexagons, gears…).
 * They are white-background JPGs, so `multiply` blending makes the white
 * disappear on light sections and only the blue artwork shows.
 * `motion` adds the idle animation: float / sway / drift / spin / glow.
 */
export function DecorImg({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  motion = "",
  width = 736,
  height = 736,
  priority = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  motion?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  return (
    <div aria-hidden={alt === ""} className={`pointer-events-none select-none ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`decor-multiply h-auto w-full ${motion} ${imgClassName}`}
      />
    </div>
  );
}

/** Section eyebrow label, e.g. "01 / ABOUT ME". */
export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-royal uppercase">
      <span className="h-px w-10 bg-cyan-bright" aria-hidden="true" />
      {index} / {label}
    </p>
  );
}

/** Pill eyebrow label, video style — small rounded tag above headings. */
export function EyebrowPill({ children, tone = "royal" }: { children: ReactNode; tone?: "royal" | "cyan" | "navy" }) {
  const toneCls =
    tone === "cyan"
      ? "bg-lightcyan text-royal"
      : tone === "navy"
        ? "bg-navy text-white"
        : "bg-royal text-white";
  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] uppercase ${toneCls}`}
    >
      {children}
    </span>
  );
}

/** Circuit-board corner decoration (from reference image 2): nodes + traces. */
export function CircuitCorner({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scale(-1, -1)" } : undefined}
    >
      <circle cx="52" cy="52" r="26" stroke="#073BBD" strokeWidth="2" />
      <circle cx="52" cy="52" r="16" stroke="#16BCEB" strokeWidth="1.5" />
      <circle cx="52" cy="52" r="6" fill="#16BCEB" className="node-pulse" />
      <path d="M78 52 H140 L160 32 H210" stroke="#073BBD" strokeWidth="1.5" className="circuit-flow" />
      <path d="M52 78 V140 L32 160 V210" stroke="#073BBD" strokeWidth="1.5" className="circuit-flow" />
      <path d="M78 66 H120 L136 82 H190" stroke="#16BCEB" strokeWidth="1.2" />
      <path d="M66 78 V120 L82 136 V180" stroke="#16BCEB" strokeWidth="1.2" />
      <circle cx="210" cy="32" r="4" fill="#073BBD" />
      <circle cx="190" cy="82" r="3.5" fill="#16BCEB" />
      <circle cx="32" cy="210" r="4" fill="#073BBD" />
      <circle cx="82" cy="180" r="3.5" fill="#16BCEB" />
      <circle cx="140" cy="52" r="3" fill="#073BBD" className="node-pulse" />
      <circle cx="52" cy="140" r="3" fill="#073BBD" className="node-pulse" />
    </svg>
  );
}

/** Small coordinate-style label used as a technical decoration. */
export function CoordLabel({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`font-mono text-[10px] tracking-[0.2em] text-royal/50 uppercase ${className}`}
    >
      {text}
    </span>
  );
}
