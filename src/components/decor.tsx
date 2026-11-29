"use client";

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
   decor.tsx — V3
   Every decoration here is BUILT IN CODE (SVG + CSS). The JPGs the user sent
   are references only: their designs are recreated as crisp, on-palette,
   animated vector artwork — nothing is pasted in as an image.
   ========================================================================== */

/** Scroll-reveal wrapper, V9 — GSAP + ScrollTrigger owns the entrance
 *  (the V9 rebuild: every section entrance is GSAP now, same API as
 *  before — `from` picks the entrance direction, `delay` the stagger).
 *  The `.is-visible` class is still added on enter, because the CSS
 *  hooks for stagger-words and the connector line key off it. Reduced
 *  motion: everything renders in its final state, no ScrollTrigger. */
const REVEAL_FROM: Record<"up" | "left" | "right" | "scale" | "tilt", gsap.TweenVars> = {
  up: { y: 28 },
  left: { x: -36 },
  right: { x: 36 },
  scale: { scale: 0.94, y: 16 },
  tilt: { y: 28, rotation: 2.5 },
};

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
    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, ...REVEAL_FROM[from] });
      gsap.to(el, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 0.9,
        ease: "power3.out",
        delay: delay / 1000,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => el.classList.add("is-visible"),
        },
      });
    });
    return () => ctx.revert();
  }, [delay, from]);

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
    <div ref={ref} className={`reveal ${variant} ${className}`}>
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

/* ------------------------------------------------------------------ */
/*  Seeded random — deterministic so the artwork never shifts between  */
/*  renders or between server and client.                              */
/* ------------------------------------------------------------------ */
function mulberry32(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/*  HEX GRID — the hexagon reference, rebuilt as code.                 */
/*  Honeycomb of blue-outlined hexagons in mixed sizes: some stroked,   */
/*  some filled pale cyan, a few solid royal, dots at the joints —     */
/*  fading to pale toward the bottom, each cell gently pulsing.        */
/* ------------------------------------------------------------------ */
function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

export function HexGrid({ className = "" }: { className?: string }) {
  const fadeId = useId();
  const r = 42;
  const stepX = 1.5 * r;
  const stepY = Math.sqrt(3) * r;
  const rand = mulberry32(7);
  const cells: { pts: string; fill: string; stroke: string; sw: number; o: number; delay: number; dot: boolean }[] = [];
  let col = 0;
  for (let x = -r; x < 720 + r; x += stepX, col++) {
    const yOff = col % 2 === 0 ? 0 : stepY / 2;
    for (let y = -r + yOff; y < 360 + r; y += stepY) {
      const roll = rand();
      if (roll < 0.2) continue; // organic gaps
      const big = rand() < 0.14;
      const rr = big ? r * 1.28 : r;
      const kind = rand();
      cells.push({
        pts: hexPoints(x, y, rr),
        fill: kind < 0.14 ? "#073BBD" : kind < 0.34 ? "#DDF7FF" : "none",
        stroke: kind < 0.14 ? "#073BBD" : "#073BBD",
        sw: big ? 3.4 : 2.2,
        o: 0.55 + rand() * 0.45,
        delay: (cells.length % 7) * 0.55,
        dot: rand() < 0.22,
      });
    }
  }
  return (
    <svg viewBox="0 0 720 360" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="72%" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.92" />
        </linearGradient>
      </defs>
      {cells.map((c, i) => (
        <g key={i}>
          <polygon
            points={c.pts}
            fill={c.fill}
            stroke={c.stroke}
            strokeWidth={c.sw}
            strokeLinejoin="round"
            className="hex-cell"
            style={{ "--ho": c.o, "--hd": `${c.delay}s` } as CSSProperties}
          />
          {c.dot && (
            <circle
              cx={c.pts.split(" ")[0].split(",")[0]}
              cy={c.pts.split(" ")[0].split(",")[1]}
              r="5"
              fill="#16BCEB"
              className="node-pulse"
            />
          )}
        </g>
      ))}
      <rect width="720" height="360" fill={`url(#${fadeId})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  CIRCUIT RING — the circuit-ring reference, rebuilt as code.        */
/*  Gradient ring with tick marks, a slowly rotating dashed arc, and   */
/*  horizontal traces with 45° jogs ending in pulsing nodes, both      */
/*  sides — glowing like a live board.                                 */
/* ------------------------------------------------------------------ */
function Trace({ d, tone = "#073BBD", w = 2 }: { d: string; tone?: string; w?: number }) {
  return <path d={d} stroke={tone} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

export function CircuitRing({ className = "" }: { className?: string }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={`anim-glow ${className}`}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16BCEB" />
          <stop offset="55%" stopColor="#073BBD" />
          <stop offset="100%" stopColor="#16BCEB" />
        </linearGradient>
      </defs>

      {/* rotating dashed orbit */}
      <g className="svg-spin-slow" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="128" stroke="#16BCEB" strokeWidth="2" strokeDasharray="3 12" strokeLinecap="round" opacity="0.7" />
        <circle cx="200" cy="72" r="5" fill="#073BBD" />
      </g>
      <circle cx="200" cy="200" r="112" stroke="#073BBD" strokeWidth="1.4" strokeDasharray="1 7" strokeLinecap="round" opacity="0.35" />

      {/* tick marks around the ring */}
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * Math.PI) / 12;
        const x1 = 200 + 96 * Math.cos(a);
        const y1 = 200 + 96 * Math.sin(a);
        const x2 = 200 + (i % 6 === 0 ? 106 : 101) * Math.cos(a);
        const y2 = 200 + (i % 6 === 0 ? 106 : 101) * Math.sin(a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#073BBD" strokeWidth={i % 6 === 0 ? 2.4 : 1.4} opacity="0.6" />;
      })}

      {/* the ring */}
      <circle cx="200" cy="200" r="84" stroke={`url(#${gradId})`} strokeWidth="15" />
      <circle cx="200" cy="200" r="70" stroke="#073BBD" strokeWidth="1.6" opacity="0.35" />
      <circle cx="200" cy="200" r="98" stroke="#16BCEB" strokeWidth="1.2" opacity="0.4" />

      {/* left traces */}
      <Trace d="M116 158 H62 L40 136 H8" />
      <Trace d="M114 186 H70 L52 204 H16" tone="#16BCEB" w={1.6} />
      <Trace d="M116 216 H64 L44 236 H10" />
      <Trace d="M118 244 H76 L58 262 H26" tone="#16BCEB" w={1.6} />
      {/* right traces */}
      <Trace d="M284 158 H338 L360 136 H392" />
      <Trace d="M286 186 H330 L348 204 H384" tone="#16BCEB" w={1.6} />
      <Trace d="M284 216 H336 L356 236 H390" />
      <Trace d="M282 244 H324 L342 262 H374" tone="#16BCEB" w={1.6} />
      {/* top + bottom traces */}
      <Trace d="M168 122 V76 L146 54 V30" tone="#16BCEB" w={1.6} />
      <Trace d="M232 122 V82 L254 60 V34" />
      <Trace d="M172 278 V322 L150 344 V372" />
      <Trace d="M228 278 V318 L250 340 V368" tone="#16BCEB" w={1.6} />

      {/* end nodes */}
      {[
        [8, 136, "#073BBD", 7], [16, 204, "#16BCEB", 6], [10, 236, "#073BBD", 7], [26, 262, "#16BCEB", 6],
        [392, 136, "#073BBD", 7], [384, 204, "#16BCEB", 6], [390, 236, "#073BBD", 7], [374, 262, "#16BCEB", 6],
        [146, 30, "#16BCEB", 6], [254, 34, "#073BBD", 6], [150, 372, "#073BBD", 6], [250, 368, "#16BCEB", 6],
      ].map(([x, y, c, r], i) => (
        <circle key={i} cx={x} cy={y} r={r as number} fill={c as string} className="node-pulse" style={{ animationDelay: `${(i % 4) * 0.6}s` } as CSSProperties} />
      ))}
      {/* joint nodes on the ring */}
      <circle cx="116" cy="200" r="5" fill="#073BBD" />
      <circle cx="284" cy="200" r="5" fill="#073BBD" />
      <circle cx="200" cy="116" r="5" fill="#16BCEB" />
      <circle cx="200" cy="284" r="5" fill="#16BCEB" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  GEARS — the gears reference, rebuilt as code.                      */
/*  Real generated gear teeth (no stock shape): a big meshing gear,    */
/*  two smaller counter-rotating gears, dial gauges and traces —       */
/*  all glowing, all turning.                                          */
/* ------------------------------------------------------------------ */
function gearPath(cx: number, cy: number, rTip: number, rRoot: number, teeth: number): string {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const angles = [a, a + step * 0.2, a + step * 0.34, a + step * 0.52];
    const radii = [rRoot, rTip, rTip, rRoot];
    angles.forEach((ang, k) => {
      const r = radii[k];
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(2)},${(cy + r * Math.sin(ang)).toFixed(2)}`);
    });
  }
  return `M${pts.join(" L")} Z`;
}

function GearShape({
  cx, cy, rTip, rRoot, teeth, gradId, spinClass = "",
}: {
  cx: number; cy: number; rTip: number; rRoot: number; teeth: number; gradId: string; spinClass?: string;
}) {
  const hub = rRoot * 0.42;
  return (
    <g className={spinClass} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <path d={gearPath(cx, cy, rTip, rRoot, teeth)} fill={`url(#${gradId})`} stroke="#071C49" strokeWidth="1" strokeOpacity="0.25" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={rRoot * 0.66} fill="#ffffff" stroke="#073BBD" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r={rRoot * 0.66 - 7} fill="none" stroke="#16BCEB" strokeWidth="1.2" strokeDasharray="2 5" opacity="0.8" />
      <circle cx={cx} cy={cy} r={hub * 0.55} fill="#073BBD" />
      <circle cx={cx} cy={cy} r={hub * 0.55} fill="none" stroke="#16BCEB" strokeWidth="1.4" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i * Math.PI) / 3;
        return (
          <circle
            key={i}
            cx={cx + hub * 0.95 * Math.cos(a)}
            cy={cy + hub * 0.95 * Math.sin(a)}
            r="3.4"
            fill="#073BBD"
          />
        );
      })}
    </g>
  );
}

export function GearCluster({ className = "" }: { className?: string }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={`anim-glow-royal ${className}`}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16BCEB" />
          <stop offset="55%" stopColor="#073BBD" />
          <stop offset="100%" stopColor="#071C49" />
        </linearGradient>
      </defs>

      {/* dial gauges */}
      <g opacity="0.85">
        <circle cx="86" cy="92" r="34" stroke="#073BBD" strokeWidth="2" />
        <circle cx="86" cy="92" r="26" stroke="#16BCEB" strokeWidth="1.4" strokeDasharray="3 4" />
        <circle cx="86" cy="92" r="5" fill="#073BBD" />
        <path d="M86 92 L104 74" stroke="#073BBD" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="318" cy="76" r="22" stroke="#073BBD" strokeWidth="1.6" />
        <circle cx="318" cy="76" r="14" stroke="#16BCEB" strokeWidth="1.2" strokeDasharray="2 4" />
        <circle cx="318" cy="76" r="3.5" fill="#16BCEB" />
      </g>

      {/* circuit traces with dots */}
      <path d="M20 330 H96 L120 306 H168" stroke="#073BBD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 362 H84 L108 338 H150" stroke="#16BCEB" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M380 330 H330 L312 312" stroke="#073BBD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="330" r="5" fill="#073BBD" className="node-pulse" />
      <circle cx="20" cy="362" r="5" fill="#16BCEB" className="node-pulse" />
      <circle cx="380" cy="330" r="5" fill="#073BBD" className="node-pulse" />
      <path d="M40 388 L72 388 M84 388 L104 388" stroke="#073BBD" strokeWidth="5" strokeLinecap="round" opacity="0.8" />

      {/* meshing gears */}
      <GearShape cx={252} cy={238} rTip={118} rRoot={98} teeth={12} gradId={gradId} spinClass="svg-spin-slow" />
      <GearShape cx={104} cy={196} rTip={56} rRoot={46} teeth={8} gradId={gradId} spinClass="svg-spin-slow-rev" />
      <GearShape cx={330} cy={330} rTip={40} rRoot={33} teeth={7} gradId={gradId} spinClass="svg-spin-slow" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  CIRCUIT BOARD — the circuit-board texture, rebuilt as code.        */
/*  A field of traces with 45° jogs, ring nodes and end dots, seeded   */
/*  so it is identical on every render; slowly pans like a live board. */
/* ------------------------------------------------------------------ */
export function CircuitBoard({ className = "" }: { className?: string }) {
  const rand = mulberry32(42);
  const traces: { d: string; tone: string; w: number; dot: [number, number, number, string] }[] = [];
  const rings: [number, number, number][] = [];
  for (let i = 0; i < 16; i++) {
    let x = 40 + rand() * 720;
    let y = 40 + rand() * 720;
    let d = `M${x.toFixed(0)} ${y.toFixed(0)}`;
    const segs = 3 + Math.floor(rand() * 3);
    for (let s = 0; s < segs; s++) {
      const len = 50 + rand() * 110;
      const dir = Math.floor(rand() * 4);
      if (dir === 0) x += len;
      else if (dir === 1) x -= len;
      else if (dir === 2) y += len;
      else y -= len;
      // 45° jog on some segments
      if (rand() < 0.45) {
        const jog = 22 + rand() * 26;
        d += ` L${(x + (dir < 2 ? 0 : jog)).toFixed(0)} ${(y + (dir < 2 ? jog : 0)).toFixed(0)}`;
        if (dir < 2) y += jog;
        else x += jog;
      }
      d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
      if (rand() < 0.4) rings.push([x, y, 6 + rand() * 6]);
    }
    traces.push({
      d,
      tone: rand() < 0.6 ? "#073BBD" : "#16BCEB",
      w: 1.4 + rand() * 0.8,
      dot: [x, y, 3 + rand() * 2.4, rand() < 0.5 ? "#073BBD" : "#16BCEB"],
    });
  }
  return (
    <svg viewBox="0 0 800 800" fill="none" aria-hidden="true" className={`anim-pan ${className}`}>
      {traces.map((t, i) => (
        <path key={i} d={t.d} stroke={t.tone} strokeWidth={t.w} strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      ))}
      {rings.map(([x, y, r], i) => (
        <g key={`r${i}`} opacity="0.55">
          <circle cx={x} cy={y} r={r} stroke="#073BBD" strokeWidth="1.4" />
          <circle cx={x} cy={y} r={r * 0.45} fill="#16BCEB" />
        </g>
      ))}
      {traces.map((t, i) => (
        <circle key={`d${i}`} cx={t.dot[0]} cy={t.dot[1]} r={t.dot[2]} fill={t.dot[3]} className="node-pulse" style={{ animationDelay: `${(i % 5) * 0.5}s` } as CSSProperties} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  DIAGONAL BARS — the blue-geometry reference, rebuilt as code.      */
/*  Slanted royal/cyan bars and hairlines framing a corner, like the   */
/*  reference's tech frame — drifting slowly, one bar glowing.         */
/* ------------------------------------------------------------------ */
export function DiagonalBars({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const gradId = useId();
  const slant = (x: number, y: number, w: number, h: number, s = 46) =>
    `${x},${y} ${x + w},${y} ${x + w - s},${y + h} ${x - s},${y + h}`;
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`anim-drift ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#073BBD" />
          <stop offset="100%" stopColor="#16BCEB" />
        </linearGradient>
      </defs>
      <polygon points={slant(30, 0, 90, 400, 60)} fill="#073BBD" opacity="0.92" />
      <polygon points={slant(150, 0, 34, 400, 60)} fill={`url(#${gradId})`} opacity="0.85" />
      <polygon points={slant(210, 0, 16, 400, 60)} fill="#16BCEB" opacity="0.75" />
      <polygon points={slant(96, 120, 130, 240, 46)} fill="#16BCEB" opacity="0.9" className="anim-glow" />
      <polygon points={slant(260, 60, 60, 180, 40)} fill="#073BBD" opacity="0.55" />
      <line x1="60" y1="20" x2="10" y2="380" stroke="#16BCEB" strokeWidth="2" opacity="0.6" />
      <line x1="330" y1="0" x2="280" y2="360" stroke="#073BBD" strokeWidth="1.6" opacity="0.5" />
      <line x1="356" y1="40" x2="312" y2="330" stroke="#16BCEB" strokeWidth="1.2" opacity="0.45" />
    </svg>
  );
}

/** Word-stagger heading (Alchemy video): each word rises and settles in
 *  turn when the ancestor .reveal becomes visible. `base` staggers the
 *  first word; each following word adds 55ms. Use inside a <Reveal>. */
export function StaggerWords({ text, base = 0 }: { text: string; base?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`}>
          <span
            className="stagger-word"
            style={{ "--sw-delay": `${base + i * 55}ms` } as CSSProperties}
          >
            {w}
          </span>
          {i < text.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </>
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

/** Circuit-board corner decoration, built as code: concentric nodes +
 *  traces running right and down, with glowing pulsing nodes and a
 *  rotating dashed arc. */
export function CircuitCorner({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`anim-glow ${className}`}
      style={flip ? { transform: "scale(-1, -1)" } : undefined}
    >
      <g className="svg-spin-slow" style={{ transformOrigin: "52px 52px" }}>
        <circle cx="52" cy="52" r="38" stroke="#16BCEB" strokeWidth="1.4" strokeDasharray="2 8" strokeLinecap="round" opacity="0.7" />
      </g>
      <circle cx="52" cy="52" r="26" stroke="#073BBD" strokeWidth="2.4" />
      <circle cx="52" cy="52" r="16" stroke="#16BCEB" strokeWidth="1.6" />
      <circle cx="52" cy="52" r="6" fill="#16BCEB" className="node-pulse" />
      <path d="M78 52 H140 L160 32 H210" stroke="#073BBD" strokeWidth="1.6" className="circuit-flow" />
      <path d="M52 78 V140 L32 160 V210" stroke="#073BBD" strokeWidth="1.6" className="circuit-flow" />
      <path d="M78 66 H120 L136 82 H190" stroke="#16BCEB" strokeWidth="1.2" />
      <path d="M66 78 V120 L82 136 V180" stroke="#16BCEB" strokeWidth="1.2" />
      <path d="M86 44 H150 L166 28 H200" stroke="#073BBD" strokeWidth="1.2" opacity="0.7" />
      <path d="M44 86 V150 L28 166 V200" stroke="#16BCEB" strokeWidth="1.2" opacity="0.7" />
      <circle cx="210" cy="32" r="4.5" fill="#073BBD" className="node-pulse" />
      <circle cx="190" cy="82" r="3.5" fill="#16BCEB" className="node-pulse" />
      <circle cx="32" cy="210" r="4.5" fill="#073BBD" className="node-pulse" />
      <circle cx="82" cy="180" r="3.5" fill="#16BCEB" className="node-pulse" />
      <circle cx="200" cy="28" r="3.5" fill="#16BCEB" />
      <circle cx="28" cy="200" r="3.5" fill="#073BBD" />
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

/* ============================================================================
   V5 — Creatiwise language, built in code: the reference's sparkle stars,
   wavy-line background, single gears, dotted journey path and robot doodles.
   Our palette (navy / royal / cyan) replaces the reference's black.
   ========================================================================== */

/** Four-point sparkle star — the reference's signature doodle. */
export function Sparkle({
  className = "",
  tone = "royal",
  float = false,
}: {
  className?: string;
  tone?: "royal" | "cyan" | "navy" | "white";
  float?: boolean;
}) {
  const fill =
    tone === "cyan" ? "#16BCEB" : tone === "navy" ? "#071C49" : tone === "white" ? "#ffffff" : "#073BBD";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`${float ? "sparkle-float" : ""} ${className}`}
    >
      <path
        d="M12 1.5 C 13.2 8.2, 15.8 10.8, 22.5 12 C 15.8 13.2, 13.2 15.8, 12 22.5 C 10.8 15.8, 8.2 13.2, 1.5 12 C 8.2 10.8, 10.8 8.2, 12 1.5 Z"
        fill={fill}
      />
    </svg>
  );
}

/** Parallel wavy lines — the reference's background motif, drawn in code. */
export function WavyLines({
  className = "",
  tone = "#071C49",
  lines = 5,
}: {
  className?: string;
  tone?: string;
  lines?: number;
}) {
  return (
    <svg viewBox="0 0 400 220" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
      {Array.from({ length: lines }, (_, i) => {
        const y = 18 + i * 40;
        return (
          <path
            key={i}
            d={`M-10 ${y} C 80 ${y - 26}, 160 ${y + 26}, 240 ${y} S 360 ${y - 22}, 410 ${y}`}
            stroke={tone}
            strokeWidth={i === 0 ? 2.2 : 1.4}
            strokeLinecap="round"
            opacity={0.55 - i * 0.07}
          />
        );
      })}
    </svg>
  );
}

/** One small gear — reuse of the generated gear shape, for scattering
 *  mechanism decor across sections. `spin` picks the direction. */
export function Gear({
  className = "",
  spin = "slow",
}: {
  className?: string;
  spin?: "slow" | "rev" | "none";
}) {
  const gradId = useId();
  const spinClass = spin === "rev" ? "svg-spin-slow-rev" : spin === "none" ? "" : "svg-spin-slow";
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16BCEB" />
          <stop offset="55%" stopColor="#073BBD" />
          <stop offset="100%" stopColor="#071C49" />
        </linearGradient>
      </defs>
      <GearShape cx={100} cy={100} rTip={92} rRoot={76} teeth={10} gradId={gradId} spinClass={spinClass} />
    </svg>
  );
}

/** Dotted serpentine connector — the reference's dashed path that links
 *  the four journey cards, with a node dot at each step. Drawn across
 *  the journey grid on desktop only. */
export function DashedPath({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 420"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M150 30 C 300 10, 360 120, 450 110 S 660 50, 750 70 S 960 160, 1050 140"
        stroke="#073BBD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="0.5 12"
        opacity="0.45"
        className="dash-march"
      />
      {[
        [150, 30],
        [450, 110],
        [750, 70],
        [1050, 140],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#ffffff" stroke="#073BBD" strokeWidth="2" />
          <circle cx={x} cy={y} r="4" fill="#16BCEB" className="node-pulse" />
        </g>
      ))}
    </svg>
  );
}

/** Hand-drawn robot doodle — stroke style, like the reference's sparkles
 *  but ours: a little bot face with an antenna. */
export function BotDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <path d="M60 22 V8" stroke="#073BBD" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="8" r="5" fill="#16BCEB" />
      <rect x="22" y="26" width="76" height="56" rx="16" stroke="#071C49" strokeWidth="3" />
      <circle cx="44" cy="50" r="7" fill="#073BBD" />
      <circle cx="76" cy="50" r="7" fill="#073BBD" />
      <circle cx="46.5" cy="47.5" r="2.2" fill="#ffffff" />
      <circle cx="78.5" cy="47.5" r="2.2" fill="#ffffff" />
      <path d="M48 66 H72" stroke="#071C49" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 44 H12 M22 62 H12 M98 44 H108 M98 62 H108" stroke="#16BCEB" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 82 V96 M74 82 V96" stroke="#073BBD" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  V8 — PHOTO RING: the ring that used to live inside CircuitSpread  */
/*  is now the photo's own border. It sits around the photo (inside   */
/*  the float + glitch wrappers), so it floats and glitches WITH the   */
/*  image while the side traces stay separate, as before. Same         */
/*  geometry as the old pattern ring, in its own 360 box centred on   */
/*  the photo: main ring on the photo edge, spinning dashed arc,       */
/*  ticks, pulsing nodes.                                              */
/* ------------------------------------------------------------------ */

export function PhotoRing({ className = "" }: { className?: string }) {
  const gradId = useId();
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12;
    const long = i % 6 === 0;
    const r1 = long ? 136 : 141;
    const r2 = 149;
    return {
      x1: 180 + r1 * Math.cos(a),
      y1: 180 + r1 * Math.sin(a),
      x2: 180 + r2 * Math.cos(a),
      y2: 180 + r2 * Math.sin(a),
      w: long ? 2.4 : 1.4,
    };
  });
  const ringNodes = [45, 135, 225, 315].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return { x: 180 + 150 * Math.cos(a), y: 180 + 150 * Math.sin(a) };
  });

  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16BCEB" />
          <stop offset="55%" stopColor="#073BBD" />
          <stop offset="100%" stopColor="#071C49" />
        </linearGradient>
      </defs>
      {/* V17 — JARVIS-style dial rings: the r=166 dashed ring now spins
          slowly, a dotted r=172 ring counter-rotates with two nodes
          orbiting on it, and a thin r=178 boundary ring frames them. */}
      <circle cx="180" cy="180" r="178" stroke="#073BBD" strokeWidth="1" opacity="0.3" />
      <g className="svg-spin-slow-rev" style={{ transformOrigin: "180px 180px" }}>
        <circle cx="180" cy="180" r="172" stroke="#16BCEB" strokeWidth="1.6" strokeDasharray="1 10" strokeLinecap="round" opacity="0.8" />
        <circle cx="352" cy="180" r="5" fill="#073BBD" />
        <circle cx="352" cy="180" r="2" fill="#ffffff" />
        <circle cx="8" cy="180" r="5" fill="#073BBD" />
        <circle cx="8" cy="180" r="2" fill="#ffffff" />
      </g>
      <g className="svg-spin-slow" style={{ transformOrigin: "180px 180px" }}>
        <circle cx="180" cy="180" r="166" stroke="#16BCEB" strokeWidth="2" strokeDasharray="2 8" opacity="0.5" />
      </g>
      {ticks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#073BBD" strokeWidth={t.w} strokeLinecap="round" opacity="0.75" />
      ))}
      <circle cx="180" cy="180" r="150" stroke={`url(#${gradId})`} strokeWidth="6" />
      <circle cx="180" cy="180" r="136" stroke="#073BBD" strokeWidth="2" opacity="0.55" />
      <g className="svg-spin-med" style={{ transformOrigin: "180px 180px" }}>
        <circle cx="180" cy="180" r="158" stroke="#16BCEB" strokeWidth="3.5" strokeDasharray="4 16" strokeLinecap="round" />
        <circle cx="180" cy="22" r="6" fill="#073BBD" />
      </g>
      {ringNodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="5" fill="#16BCEB" className="node-pulse" style={{ animationDelay: `${i * 0.6}s` } as CSSProperties} />
      ))}
    </svg>
  );
}
/*  built in code from the user's new reference image. Traces fan out  */
/*  from a central photo ring to both edges — chips, resistors, nodes,  */
/*  pads — with current flowing along the traces (trace-pulse), pulsing */
/*  nodes, and a slowly spinning dashed arc around the ring.           */
/*  Slightly changed from the reference on purpose: the two sides are  */
/*  mirrored but not identical (different jogs, one extra bus, chips   */
/*  at different heights), and the ring spins.                         */
/* ------------------------------------------------------------------ */

function busPath(side: "l" | "r", y: number, jogX: number, jogDy: number): string {
  if (side === "l") {
    if (jogX === 0) return `M445 ${y} L40 ${y}`;
    return `M445 ${y} L${jogX} ${y} L${jogX - 26} ${y + jogDy} L40 ${y + jogDy}`;
  }
  if (jogX === 0) return `M755 ${y} L1160 ${y}`;
  return `M755 ${y} L${jogX} ${y} L${jogX + 26} ${y + jogDy} L1160 ${y + jogDy}`;
}

function Chip({ x, y, tone }: { x: number; y: number; tone: string }) {
  return (
    <g>
      <rect x={x - 26} y={y - 13} width="52" height="26" rx="4" fill="#ffffff" stroke={tone} strokeWidth="2.5" />
      {[-18, -6, 6, 18].map((dx) => (
        <g key={dx}>
          <line x1={x + dx} y1={y - 13} x2={x + dx} y2={y - 20} stroke={tone} strokeWidth="2" />
          <line x1={x + dx} y1={y + 13} x2={x + dx} y2={y + 20} stroke={tone} strokeWidth="2" />
        </g>
      ))}
      <circle cx={x - 19} cy={y - 7} r="2.4" fill={tone} />
    </g>
  );
}

const SPREAD_LEFT = [
  { y: 82, jogX: 300, jogDy: -24, tone: "#073BBD", w: 3.5 },
  { y: 140, jogX: 340, jogDy: 18, tone: "#16BCEB", w: 3 },
  { y: 210, jogX: 0, jogDy: 0, tone: "#073BBD", w: 4 },
  { y: 280, jogX: 320, jogDy: -20, tone: "#16BCEB", w: 3 },
  { y: 338, jogX: 280, jogDy: 22, tone: "#073BBD", w: 3.5 },
] as const;

const SPREAD_RIGHT = [
  { y: 82, jogX: 900, jogDy: 20, tone: "#16BCEB", w: 3.5 },
  { y: 140, jogX: 0, jogDy: 0, tone: "#073BBD", w: 3 },
  { y: 210, jogX: 860, jogDy: -18, tone: "#073BBD", w: 4 },
  { y: 280, jogX: 880, jogDy: 22, tone: "#16BCEB", w: 3 },
  { y: 338, jogX: 920, jogDy: -24, tone: "#073BBD", w: 3.5 },
] as const;

/* V20 — dial readout: a small circular gauge with tick marks, a
   sweeping needle (.dial-needle, CSS) and a tiny label inside the
   bottom half (the needle only sweeps the top ±26°, so the label
   never collides with it). */
function DialReadout({
  cx, cy, r, label, dur, delay = "0s",
}: {
  cx: number; cy: number; r: number; label: string; dur: string; delay?: string;
}) {
  const ticks = [-60, -30, 0, 30, 60].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return {
      x1: cx + (r - 3) * Math.sin(a),
      y1: cy - (r - 3) * Math.cos(a),
      x2: cx + r * Math.sin(a),
      y2: cy - r * Math.cos(a),
      major: deg === 0,
    };
  });
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#073BBD" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r - 6} fill="none" stroke="#16BCEB" strokeWidth="1.2" strokeDasharray="2 4" opacity="0.8" />
      {ticks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#073BBD" strokeWidth={t.major ? 2.4 : 1.6} strokeLinecap="round" />
      ))}
      <text x={cx} y={cy + r - 7} textAnchor="middle" fontSize="8" fontFamily="monospace" letterSpacing="1" fill="#073BBD" opacity="0.7">
        {label}
      </text>
      <g className="dial-needle" style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: dur, animationDelay: delay } as CSSProperties}>
        <line x1={cx} y1={cy} x2={cx} y2={cy - r + 6} stroke="#073BBD" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx={cx} cy={cy} r="3" fill="#073BBD" />
      <circle cx={cx} cy={cy} r="1.2" fill="#ffffff" />
    </g>
  );
}

/* V20 — hex bolt / panel screw: a white hexagon with a cyan centre
   dot, like a board mounting screw. */
function HexBolt({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon points={hexPoints(x, y, 8)} fill="#ffffff" stroke="#073BBD" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx={x} cy={y} r="2.5" fill="#16BCEB" />
    </g>
  );
}

export function CircuitSpread({ className = "", glitching = false }: { className?: string; glitching?: boolean }) {
  // V8: the ring no longer lives here — it is the photo's own border
  // (PhotoRing, inside the float + glitch wrappers), so it floats and
  // glitches with the image. Only the side traces stay in this SVG.
  // V17: `glitching` is set by Hero while the photo glitches — the
  // whole mechanism jolts with it (system-error shake), and the spread
  // gains the detail pack at the bottom (gears, chips, capacitors,
  // diode, vias, grounds, LEDs, signal dots, resistor, clusters).
  return (
    <svg viewBox="0 0 1200 420" fill="none" aria-hidden="true" className={`${className}${glitching ? " hero-spread-glitch" : ""}`}>
      <defs>
        <linearGradient id="spread-gear-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16BCEB" />
          <stop offset="55%" stopColor="#073BBD" />
          <stop offset="100%" stopColor="#071C49" />
        </linearGradient>
      </defs>
      {/* buses — solid trace + flowing pulse overlay */}
      {SPREAD_LEFT.map((b, i) => {
        const d = busPath("l", b.y, b.jogX, b.jogDy);
        const endY = b.y + b.jogDy;
        return (
          <g key={`l${i}`}>
            {/* V19 — pathLength={1}: the .hero-boot CSS rule hides the
                trace before first paint (dasharray 1, offset 1), so
                the bus is never fully drawn for a frame at load. */}
            <path d={d} stroke={b.tone} strokeWidth={b.w} strokeLinecap="round" strokeLinejoin="round" opacity="0.9" className="circuit-trace" pathLength={1} />
            <path d={d} stroke="#16BCEB" strokeWidth="2.6" strokeLinecap="round" className="trace-pulse" opacity="1" style={{ animationDelay: `${i * 0.35}s` } as CSSProperties} />
            <circle cx="40" cy={endY} r={i % 2 === 0 ? 15 : 11} fill={i % 2 === 0 ? "#073BBD" : "#16BCEB"} className="node-pulse" style={{ animationDelay: `${i * 0.5}s` } as CSSProperties} />
            <circle cx="40" cy={endY} r="4" fill="#ffffff" />
          </g>
        );
      })}
      {SPREAD_RIGHT.map((b, i) => {
        const d = busPath("r", b.y, b.jogX, b.jogDy);
        const endY = b.y + b.jogDy;
        return (
          <g key={`r${i}`}>
            {/* V19 — pathLength={1}: see the left buses above. */}
            <path d={d} stroke={b.tone} strokeWidth={b.w} strokeLinecap="round" strokeLinejoin="round" opacity="0.9" className="circuit-trace" pathLength={1} />
            <path d={d} stroke="#16BCEB" strokeWidth="2.6" strokeLinecap="round" className="trace-pulse" opacity="1" style={{ animationDelay: `${(i + 2) * 0.35}s` } as CSSProperties} />
            <circle cx="1160" cy={endY} r={i % 2 === 0 ? 15 : 11} fill={i % 2 === 0 ? "#073BBD" : "#16BCEB"} className="node-pulse" style={{ animationDelay: `${(i + 1) * 0.5}s` } as CSSProperties} />
            <circle cx="1160" cy={endY} r="4" fill="#ffffff" />
          </g>
        );
      })}
      {/* extra short bus, right side only (the "slight change") */}
      <g>
        <path d="M755 168 L960 168" stroke="#16BCEB" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M755 168 L960 168" stroke="#073BBD" strokeWidth="2.6" strokeLinecap="round" className="trace-pulse" />
        <rect x="952" y="160" width="16" height="16" rx="2" fill="#ffffff" stroke="#073BBD" strokeWidth="2" />
      </g>

      {/* fan traces above / below the ring */}
      {[
        "M556 58 L500 24 L456 24",
        "M644 58 L700 24 L744 24",
        "M556 362 L500 396 L456 396",
        "M644 362 L700 396 L744 396",
      ].map((d, i) => (
        <g key={i}>
          <path d={d} stroke={i % 2 === 0 ? "#073BBD" : "#16BCEB"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
          <circle cx={i % 2 === 0 ? 456 : 744} cy={i < 2 ? 24 : 396} r="7" fill="#073BBD" className="node-pulse" />
        </g>
      ))}

      {/* chips on the buses */}
      <Chip x={320} y={158} tone="#073BBD" />
      <Chip x={240} y={260} tone="#16BCEB" />
      <Chip x={860} y={280} tone="#073BBD" />
      <Chip x={1000} y={192} tone="#16BCEB" />

      {/* resistors — zigzag on two buses */}
      <polyline points="170,58 178,49 186,67 194,49 202,67 210,58" stroke="#073BBD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polyline points="990,314 998,305 1006,323 1014,305 1022,323 1030,314" stroke="#16BCEB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* solder pads — squares and diamonds */}
      {[
        [150, 100], [90, 250], [200, 380], [1050, 100], [1100, 250], [980, 380],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 4.5} y={y - 4.5} width="9" height="9" fill="none" stroke={i % 2 === 0 ? "#073BBD" : "#16BCEB"} strokeWidth="2" />
      ))}
      {[
        [120, 180], [1080, 180],
      ].map(([x, y], i) => (
        <rect key={`d${i}`} x={x - 5} y={y - 5} width="10" height="10" fill="#16BCEB" opacity="0.7" transform={`rotate(45 ${x} ${y})`} />
      ))}
      {/* hex-dot cluster, right side (variation) */}
      <g stroke="#073BBD" strokeWidth="1.6" opacity="0.8">
        <polygon points="1120,66 1132,73 1132,87 1120,94 1108,87 1108,73" fill="none" />
        <polygon points="1146,84 1156,90 1156,100 1146,106 1136,100 1136,90" fill="none" />
        <circle cx="1120" cy="80" r="2.5" fill="#16BCEB" stroke="none" />
      </g>
      {/* dot triangle, left side (variation) */}
      <g fill="#073BBD" opacity="0.75">
        <circle cx="80" cy="86" r="3.5" />
        <circle cx="94" cy="98" r="3.5" />
        <circle cx="66" cy="98" r="3.5" />
      </g>

      {/* V17 — mechanism detail pack. Everything sits in the side zones
          (x < 445 or x > 755), clear of the centre photo ring and of
          the buses it does not sit on. */}
      {/* gears — slow, opposite directions */}
      <GearShape cx={120} cy={108} rTip={30} rRoot={24} teeth={8} gradId="spread-gear-grad" spinClass="svg-spin-slow" />
      <GearShape cx={1080} cy={362} rTip={28} rRoot={22} teeth={8} gradId="spread-gear-grad" spinClass="svg-spin-slow-rev" />
      {/* extra chips */}
      <Chip x={210} y={120} tone="#073BBD" />
      <Chip x={960} y={350} tone="#16BCEB" />
      {/* capacitors — plates straddle the bus, the white gap breaks the line */}
      <g>
        <rect x="294" y="207" width="12" height="6" fill="#ffffff" />
        <line x1="296" y1="202" x2="296" y2="218" stroke="#073BBD" strokeWidth="2.5" />
        <line x1="304" y1="202" x2="304" y2="218" stroke="#073BBD" strokeWidth="2.5" />
      </g>
      <g>
        <rect x="1044" y="137" width="12" height="6" fill="#ffffff" />
        <line x1="1046" y1="132" x2="1046" y2="148" stroke="#16BCEB" strokeWidth="2.5" />
        <line x1="1054" y1="132" x2="1054" y2="148" stroke="#16BCEB" strokeWidth="2.5" />
      </g>
      {/* diode on the left y=280 bus (the bus runs at y=260 there) */}
      <g>
        <polygon points="180,252 180,268 196,260" fill="#ffffff" stroke="#073BBD" strokeWidth="2" strokeLinejoin="round" />
        <line x1="200" y1="252" x2="200" y2="268" stroke="#073BBD" strokeWidth="2.5" />
      </g>
      {/* vias — donut circles */}
      {[[90, 300], [1110, 120], [150, 185], [1020, 240]].map(([x, y], i) => (
        <g key={`via${i}`}>
          <circle cx={x} cy={y} r="6" fill="#ffffff" stroke={i % 2 === 0 ? "#073BBD" : "#16BCEB"} strokeWidth="2" />
          <circle cx={x} cy={y} r="2.5" fill={i % 2 === 0 ? "#073BBD" : "#16BCEB"} />
        </g>
      ))}
      {/* ground symbols */}
      <g stroke="#073BBD" strokeWidth="2" strokeLinecap="round">
        <line x1="80" y1="58" x2="80" y2="64" />
        <line x1="72" y1="66" x2="88" y2="66" />
        <line x1="75" y1="72" x2="85" y2="72" />
        <line x1="78" y1="78" x2="82" y2="78" />
      </g>
      <g stroke="#16BCEB" strokeWidth="2" strokeLinecap="round">
        <line x1="1120" y1="302" x2="1120" y2="308" />
        <line x1="1112" y1="310" x2="1128" y2="310" />
        <line x1="1115" y1="316" x2="1125" y2="316" />
        <line x1="1118" y1="322" x2="1122" y2="322" />
      </g>
      {/* blinking status LEDs */}
      <g className="led-blink">
        <circle cx="260" cy="140" r="5" fill="#16BCEB" />
        <line x1="266" y1="134" x2="270" y2="130" stroke="#16BCEB" strokeWidth="2" strokeLinecap="round" />
        <line x1="268" y1="141" x2="273" y2="141" stroke="#16BCEB" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="led-blink" style={{ animationDelay: "0.8s" } as CSSProperties}>
        <circle cx="900" cy="320" r="5" fill="#073BBD" />
        <line x1="894" y1="314" x2="890" y2="310" stroke="#073BBD" strokeWidth="2" strokeLinecap="round" />
        <line x1="892" y1="321" x2="887" y2="321" stroke="#073BBD" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* travelling signal dots — data packets on the buses */}
      <g className="signal-dot">
        <circle r="4" fill="#16BCEB">
          <animateMotion dur="7s" begin="2.5s" repeatCount="indefinite" path="M40 360 L254 360 L280 338 L445 338" />
        </circle>
        <circle r="1.8" fill="#ffffff">
          <animateMotion dur="7s" begin="2.5s" repeatCount="indefinite" path="M40 360 L254 360 L280 338 L445 338" />
        </circle>
      </g>
      <g className="signal-dot">
        <circle r="4" fill="#073BBD">
          <animateMotion dur="9s" begin="2.5s" repeatCount="indefinite" path="M1160 314 L946 314 L920 338 L755 338" />
        </circle>
        <circle r="1.8" fill="#ffffff">
          <animateMotion dur="9s" begin="2.5s" repeatCount="indefinite" path="M1160 314 L946 314 L920 338 L755 338" />
        </circle>
      </g>
      <g className="signal-dot">
        <circle r="4" fill="#16BCEB">
          <animateMotion dur="11s" begin="2.5s" repeatCount="indefinite" path="M445 82 L300 82 L274 58 L40 58" />
        </circle>
        <circle r="1.8" fill="#ffffff">
          <animateMotion dur="11s" begin="2.5s" repeatCount="indefinite" path="M445 82 L300 82 L274 58 L40 58" />
        </circle>
      </g>
      {/* extra resistor on the right y=82 bus (the bus runs at y=102 there) */}
      <polyline points="1000,102 1008,93 1016,111 1024,93 1032,111 1040,102" stroke="#16BCEB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* mirrored clusters: hex-dot cluster left, dot triangle right */}
      <g stroke="#16BCEB" strokeWidth="1.6" opacity="0.8">
        <polygon points="60,116 72,123 72,137 60,144 48,137 48,123" fill="none" />
        <polygon points="86,134 96,140 96,150 86,156 76,150 76,140" fill="none" />
        <circle cx="60" cy="130" r="2.5" fill="#073BBD" stroke="none" />
      </g>
      <g fill="#16BCEB" opacity="0.75">
        <circle cx="1110" cy="220" r="3.5" />
        <circle cx="1124" cy="232" r="3.5" />
        <circle cx="1096" cy="232" r="3.5" />
      </g>

      {/* V20 — more unique mechanism detail, same JARVIS/blue-white
          system. Everything sits in the side zones (x < 445 or
          x > 755), clear of the centre photo ring and of the buses
          it does not sit on. Nothing here replaces the V17 pack —
          this adds to it: dial readouts, a meshing mini gear cluster,
          hex bolts, data ribbons, bus labels, one more chip, and a
          cable connector. */}
      {/* dial readouts — gauges with sweeping needles */}
      <DialReadout cx={390} cy={30} r={20} label="SYS" dur="3.2s" />
      <DialReadout cx={820} cy={45} r={24} label="PWR" dur="3.8s" delay="0.6s" />
      {/* mini gear cluster — two small gears meshing, bottom-left,
          below the y=338 bus, left of the fan traces */}
      <GearShape cx={330} cy={382} rTip={22} rRoot={17} teeth={7} gradId="spread-gear-grad" spinClass="svg-spin-slow" />
      <GearShape cx={366} cy={366} rTip={20} rRoot={15} teeth={7} gradId="spread-gear-grad" spinClass="svg-spin-slow-rev" />
      {/* hex bolts — panel screws in the four corners of the board */}
      <HexBolt x={60} y={18} />
      <HexBolt x={1140} y={18} />
      <HexBolt x={60} y={402} />
      <HexBolt x={1140} y={402} />
      {/* data ribbons — three parallel traces each side */}
      <g stroke="#073BBD" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
        <line x1="64" y1="30" x2="160" y2="30" />
        <line x1="64" y1="38" x2="160" y2="38" />
        <line x1="64" y1="46" x2="160" y2="46" />
      </g>
      {[30, 38, 46].map((y) => (
        <circle key={`rl${y}`} cx="160" cy={y} r="2.5" fill="#16BCEB" />
      ))}
      <g stroke="#16BCEB" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
        <line x1="1060" y1="40" x2="1156" y2="40" />
        <line x1="1060" y1="48" x2="1156" y2="48" />
        <line x1="1060" y1="56" x2="1156" y2="56" />
      </g>
      {[40, 48, 56].map((y) => (
        <circle key={`rr${y}`} cx="1060" cy={y} r="2.5" fill="#073BBD" />
      ))}
      {/* data-bus labels — mono type next to the buses */}
      <text x="56" y="202" fontSize="11" fontFamily="monospace" letterSpacing="1.5" fill="#073BBD" opacity="0.65">
        DATA·BUS
      </text>
      <text x="1060" y="205" fontSize="11" fontFamily="monospace" letterSpacing="1.5" fill="#073BBD" opacity="0.65">
        PWR·5V
      </text>
      {/* one more chip, straddling the left y=210 bus (same pattern
          as the other chips, which sit on their buses) */}
      <Chip x={400} y={210} tone="#073BBD" />
      {/* cable connector — socket with pins, bottom-right, below the
          y=338 bus, left of the big gear */}
      <g>
        <rect x="790" y="378" width="52" height="20" rx="3" fill="#ffffff" stroke="#073BBD" strokeWidth="2" />
        {[800, 812, 824, 836].map((x) => (
          <line key={x} x1={x} y1="378" x2={x} y2="366" stroke="#073BBD" strokeWidth="2" />
        ))}
        <circle cx="796" cy="388" r="2.5" fill="#16BCEB" />
        <circle cx="836" cy="388" r="2.5" fill="#16BCEB" />
        <text x="850" y="392" fontSize="9" fontFamily="monospace" letterSpacing="1" fill="#073BBD" opacity="0.65">
          J3
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  V20 — TRACE STRIP: a short horizontal run of parallel traces      */
/*  with 45° jogs, end dots and vias — a faint background strip for   */
/*  the Skills section (NOT the hero's buses: different geometry,     */
/*  different scale, different job).                                  */
/* ------------------------------------------------------------------ */
export function TraceStrip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 60" fill="none" aria-hidden="true" className={className}>
      <path d="M8 14 H120 L134 28 H200 L214 14 H252" stroke="#073BBD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 30 H80 L94 44 H170 L184 30 H252" stroke="#16BCEB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 46 H190 L204 32 H252" stroke="#073BBD" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      <circle cx="8" cy="14" r="3.5" fill="#073BBD" />
      <circle cx="252" cy="14" r="3.5" fill="#16BCEB" />
      <circle cx="8" cy="30" r="3.5" fill="#16BCEB" />
      <circle cx="252" cy="30" r="3.5" fill="#073BBD" />
      <circle cx="8" cy="46" r="3" fill="#073BBD" />
      <circle cx="252" cy="46" r="3" fill="#16BCEB" />
      <g>
        <circle cx="60" cy="30" r="5" fill="#ffffff" stroke="#073BBD" strokeWidth="1.6" />
        <circle cx="60" cy="30" r="2" fill="#073BBD" />
      </g>
      <g>
        <circle cx="200" cy="28" r="5" fill="#ffffff" stroke="#16BCEB" strokeWidth="1.6" />
        <circle cx="200" cy="28" r="2" fill="#16BCEB" />
      </g>
    </svg>
  );
}
