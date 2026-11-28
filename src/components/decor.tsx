"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Scroll-reveal wrapper: fades/slides content in once when it enters view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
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

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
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
