"use client";

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";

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

    let timer = 0;
    const show = () => {
      if (delay > 0) {
        timer = window.setTimeout(() => el.classList.add("is-visible"), delay);
      } else {
        el.classList.add("is-visible");
      }
    };

    // Already within or above the initial viewport -> reveal smoothly right away.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      requestAnimationFrame(show);
      return () => {
        if (timer) window.clearTimeout(timer);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          io.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -28px 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [delay]);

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

export function Dots({ className = "", tone = "cyan" }: { className?: string; tone?: "cyan" | "royal" | "white" }) {
  const toneCls = tone === "royal" ? "dots-royal" : tone === "white" ? "dots-white" : "dots-cyan";
  return <div aria-hidden="true" className={`${toneCls} ${className}`} />;
}

export function Blob({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`anim-blob bg-lightcyan ${className}`} />;
}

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

function mulberry32(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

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
      if (roll < 0.2) continue;
      const big = rand() < 0.14;
      const rr = big ? r * 1.28 : r;
      const kind = rand();
      cells.push({
        pts: hexPoints(x, y, rr),
        fill: kind < 0.14 ? "#073BBD" : kind < 0.34 ? "#DDF7FF" : "none",
        stroke: "#073BBD",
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
      <g className="svg-spin-slow" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="128" stroke="#16BCEB" strokeWidth="2" strokeDasharray="3 12" strokeLinecap="round" opacity="0.7" />
        <circle cx="200" cy="72" r="5" fill="#073BBD" />
      </g>
      <circle cx="200" cy="200" r="112" stroke="#073BBD" strokeWidth="1.4" strokeDasharray="1 7" strokeLinecap="round" opacity="0.35" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * Math.PI) / 12;
        const x1 = Number((200 + 96 * Math.cos(a)).toFixed(2));
        const y1 = Number((200 + 96 * Math.sin(a)).toFixed(2));
        const x2 = Number((200 + (i % 6 === 0 ? 106 : 101) * Math.cos(a)).toFixed(2));
        const y2 = Number((200 + (i % 6 === 0 ? 106 : 101) * Math.sin(a)).toFixed(2));
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#073BBD" strokeWidth={i % 6 === 0 ? 2.4 : 1.4} opacity="0.6" />;
      })}
      <circle cx="200" cy="200" r="84" stroke={`url(#${gradId})`} strokeWidth="15" />
      <circle cx="200" cy="200" r="70" stroke="#073BBD" strokeWidth="1.6" opacity="0.35" />
      <circle cx="200" cy="200" r="98" stroke="#16BCEB" strokeWidth="1.2" opacity="0.4" />
      <Trace d="M116 158 H62 L40 136 H8" />
      <Trace d="M114 186 H70 L52 204 H16" tone="#16BCEB" w={1.6} />
      <Trace d="M116 216 H64 L44 236 H10" />
      <Trace d="M118 244 H76 L58 262 H26" tone="#16BCEB" w={1.6} />
      <Trace d="M284 158 H338 L360 136 H392" />
      <Trace d="M286 186 H330 L348 204 H384" tone="#16BCEB" w={1.6} />
      <Trace d="M284 216 H336 L356 236 H390" />
      <Trace d="M282 244 H324 L342 262 H374" tone="#16BCEB" w={1.6} />
      <Trace d="M168 122 V76 L146 54 V30" tone="#16BCEB" w={1.6} />
      <Trace d="M232 122 V82 L254 60 V34" />
      <Trace d="M172 278 V322 L150 344 V372" />
      <Trace d="M228 278 V318 L250 340 V368" tone="#16BCEB" w={1.6} />
      {[
        [8, 136, "#073BBD", 7], [16, 204, "#16BCEB", 6], [10, 236, "#073BBD", 7], [26, 262, "#16BCEB", 6],
        [392, 136, "#073BBD", 7], [384, 204, "#16BCEB", 6], [390, 236, "#073BBD", 7], [374, 262, "#16BCEB", 6],
        [146, 30, "#16BCEB", 6], [254, 34, "#073BBD", 6], [150, 372, "#073BBD", 6], [250, 368, "#16BCEB", 6],
      ].map(([x, y, c, r], i) => (
        <circle key={i} cx={x} cy={y} r={r as number} fill={c as string} className="node-pulse" style={{ animationDelay: `${(i % 4) * 0.6}s` } as CSSProperties} />
      ))}
      <circle cx="116" cy="200" r="5" fill="#073BBD" />
      <circle cx="284" cy="200" r="5" fill="#073BBD" />
      <circle cx="200" cy="116" r="5" fill="#16BCEB" />
      <circle cx="200" cy="284" r="5" fill="#16BCEB" />
    </svg>
  );
}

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
            cx={Number((cx + hub * 0.95 * Math.cos(a)).toFixed(2))}
            cy={Number((cy + hub * 0.95 * Math.sin(a)).toFixed(2))}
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
      <g opacity="0.85">
        <circle cx="86" cy="92" r="34" stroke="#073BBD" strokeWidth="2" />
        <circle cx="86" cy="92" r="26" stroke="#16BCEB" strokeWidth="1.4" strokeDasharray="3 4" />
        <circle cx="86" cy="92" r="5" fill="#073BBD" />
        <path d="M86 92 L104 74" stroke="#073BBD" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="318" cy="76" r="22" stroke="#073BBD" strokeWidth="1.6" />
        <circle cx="318" cy="76" r="14" stroke="#16BCEB" strokeWidth="1.2" strokeDasharray="2 4" />
        <circle cx="318" cy="76" r="3.5" fill="#16BCEB" />
      </g>
      <path d="M20 330 H96 L120 306 H168" stroke="#073BBD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 362 H84 L108 338 H150" stroke="#16BCEB" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M380 330 H330 L312 312" stroke="#073BBD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="330" r="5" fill="#073BBD" className="node-pulse" />
      <circle cx="20" cy="362" r="5" fill="#16BCEB" className="node-pulse" />
      <circle cx="380" cy="330" r="5" fill="#073BBD" className="node-pulse" />
      <path d="M40 388 L72 388 M84 388 L104 388" stroke="#073BBD" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
      <GearShape cx={252} cy={238} rTip={118} rRoot={98} teeth={12} gradId={gradId} spinClass="svg-spin-slow" />
      <GearShape cx={104} cy={196} rTip={56} rRoot={46} teeth={8} gradId={gradId} spinClass="svg-spin-slow-rev" />
      <GearShape cx={330} cy={330} rTip={40} rRoot={33} teeth={7} gradId={gradId} spinClass="svg-spin-slow" />
    </svg>
  );
}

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
      if (rand() < 0.45) {
        const jog = 22 + rand() * 26;
        d += ` L${(x + (dir < 2 ? 0 : jog)).toFixed(0)} ${(y + (dir < 2 ? jog : 0)).toFixed(0)}`;
        if (dir < 2) y += jog;
        else x += jog;
      }
      d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
      if (rand() < 0.4) rings.push([Number(x.toFixed(1)), Number(y.toFixed(1)), Number((6 + rand() * 6).toFixed(1))]);
    }
    traces.push({
      d,
      tone: rand() < 0.6 ? "#073BBD" : "#16BCEB",
      w: Number((1.4 + rand() * 0.8).toFixed(2)),
      dot: [Number(x.toFixed(1)), Number(y.toFixed(1)), Number((3 + rand() * 2.4).toFixed(2)), rand() < 0.5 ? "#073BBD" : "#16BCEB"],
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
          <circle cx={x} cy={y} r={Number((r * 0.45).toFixed(2))} fill="#16BCEB" />
        </g>
      ))}
      {traces.map((t, i) => (
        <circle key={`d${i}`} cx={t.dot[0]} cy={t.dot[1]} r={t.dot[2]} fill={t.dot[3]} className="node-pulse" style={{ animationDelay: `${(i % 5) * 0.5}s` } as CSSProperties} />
      ))}
    </svg>
  );
}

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

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-royal uppercase">
      <span className="h-px w-10 bg-cyan-bright" aria-hidden="true" />
      {index} / {label}
    </p>
  );
}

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

/** Corner circuit frame — rebuilt in code from the user's sent reference image:
 *  a concentric-ring node with a segmented outer arc, traces with 45° jogs,
 *  chevron hatches and end dots, in the site's royal/cyan tones. Used as a
 *  frame print peeking out from behind the contact form card. */
export function CircuitFrameCorner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      {/* node: segmented royal arc (top half, away from the card) + cyan quarter */}
      <circle
        cx="58"
        cy="58"
        r="30"
        stroke="#073BBD"
        strokeWidth="4"
        strokeDasharray="94 94"
        strokeLinecap="round"
        transform="rotate(180 58 58)"
      />
      <circle
        cx="58"
        cy="58"
        r="30"
        stroke="#16BCEB"
        strokeWidth="4"
        strokeDasharray="47 141"
        strokeLinecap="round"
        transform="rotate(270 58 58)"
      />
      <circle cx="58" cy="58" r="22" stroke="#16BCEB" strokeWidth="1.5" />
      <circle cx="58" cy="58" r="14" stroke="#071C49" strokeWidth="1.5" />
      <circle cx="58" cy="58" r="9" fill="#FFFFFF" stroke="#16BCEB" strokeWidth="1.5" />
      <circle cx="58" cy="58" r="5" fill="#16BCEB" />
      {/* horizontal traces (right of the node) */}
      <path
        d="M 78 34 H 138 L 150 46 H 192"
        stroke="#073BBD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 88 58 H 192" stroke="#073BBD" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M 78 76 H 138 L 150 64 H 192"
        stroke="#16BCEB"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* chevron hatches on the top trace */}
      <path
        d="M 104 30 L 110 38 M 114 30 L 120 38 M 124 30 L 130 38"
        stroke="#16BCEB"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* vertical traces (below the node) */}
      <path
        d="M 34 78 V 138 L 46 150 V 192"
        stroke="#073BBD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 58 88 V 192" stroke="#073BBD" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M 76 78 V 138 L 64 150 V 192"
        stroke="#16BCEB"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="120" r="2" fill="#073BBD" />
      {/* end dots */}
      <circle cx="192" cy="46" r="3.5" fill="#073BBD" />
      <circle cx="192" cy="58" r="3.5" fill="#073BBD" />
      <circle cx="192" cy="64" r="3.5" fill="#16BCEB" />
      <circle cx="46" cy="192" r="3.5" fill="#073BBD" />
      <circle cx="58" cy="192" r="3.5" fill="#073BBD" />
      <circle cx="64" cy="192" r="3.5" fill="#16BCEB" />
    </svg>
  );
}

/** Thin mechanism corner brackets for project images — a light viewfinder-style
 *  frame that sits on the image border without covering the photo. */
export function ImageFrameCorners({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className="absolute top-2.5 left-2.5 h-4 w-4 border-t border-l border-royal/70" />
      <span className="absolute top-2.5 right-2.5 h-4 w-4 border-t border-r border-royal/70" />
      <span className="absolute bottom-2.5 left-2.5 h-4 w-4 border-b border-l border-royal/70" />
      <span className="absolute right-2.5 bottom-2.5 h-4 w-4 border-r border-b border-royal/70" />
      <span className="absolute top-[11px] right-[11px] h-1.5 w-1.5 rounded-full bg-cyan-bright" />
    </span>
  );
}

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

/**
 * Real Python logo — the official two-snake mark, paths taken from the
 * official Python-logo-notext.svg. Default: brand colours (blue #3776AB +
 * yellow #FFD43B, white eyes). With `white`: both snakes render white and the
 * eyes dark navy, so the mark matches the other white skill icons while the
 * thin dark gap between the two snakes keeps it readable as Python.
 */
export function PythonLogo({
  className = "",
  "aria-hidden": ariaHidden,
  white = false,
}: {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
  white?: boolean;
}) {
  const snakeA = white ? "#ffffff" : "#3776AB";
  const snakeB = white ? "#ffffff" : "#FFD43B";
  const eye = white ? "#1E3A8A" : "#ffffff";
  return (
    <svg viewBox="0 0 110 110" aria-hidden={ariaHidden} className={className}>
      <path
        fill={snakeA}
        d="M55.023-0.077c-25.971,0-26.25,10.081-26.25,12.156c0,3.148,0,12.594,0,12.594h26.75v3.781c0,0-27.852,0-37.375,0c-7.949,0-17.938,4.833-17.938,26.25c0,19.673,7.792,27.281,15.656,27.281c2.335,0,9.344,0,9.344,0s0-9.765,0-13.125c0-5.491,2.721-15.656,15.406-15.656c15.91,0,19.971,0,26.531,0c3.902,0,14.906-1.696,14.906-14.406c0-13.452,0-17.89,0-24.219C82.054,11.426,81.515-0.077,55.023-0.077z"
      />
      <circle cx="40.273" cy="13.205" r="4.813" fill={eye} />
      <path
        fill={snakeB}
        d="M55.397,109.923c25.959,0,26.282-10.271,26.282-12.156c0-3.148,0-12.594,0-12.594H54.897v-3.781c0,0,28.032,0,37.375,0c8.009,0,17.938-4.954,17.938-26.25c0-23.322-10.538-27.281-15.656-27.281c-2.336,0-9.344,0-9.344,0s0,10.216,0,13.125c0,5.491-2.631,15.656-15.406,15.656c-15.91,0-19.476,0-26.532,0c-3.892,0-14.906,1.896-14.906,14.406c0,14.475,0,18.265,0,24.219C28.366,100.497,31.562,109.923,55.397,109.923z"
      />
      <circle cx="70.148" cy="96.641" r="4.813" fill={eye} />
    </svg>
  );
}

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
