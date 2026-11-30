"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { HERO_IMAGES } from "@/data/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const INTERVAL_MS = 5000;
const GLITCH_SWAP_MS = 220;
const GLITCH_TOTAL_MS = 520;

/** Converts polar angle (degrees, 0° = 3 o'clock) to rounded SVG Cartesian point. */
function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [
    Number((cx + r * Math.cos(rad)).toFixed(2)),
    Number((cy + r * Math.sin(rad)).toFixed(2)),
  ];
}

/** Builds a clean SVG circular arc path between startDeg and endDeg. */
function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const [x1, y1] = polar(cx, cy, r, startDeg);
  const [x2, y2] = polar(cx, cy, r, endDeg);
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

const SLICE_TEAR_BARS = [
  { top: "16%", h: 2.5, bg: "#16BCEB", delay: "0ms" },
  { top: "34%", h: 2, bg: "#073BBD", delay: "35ms" },
  { top: "52%", h: 3, bg: "#FFFFFF", delay: "15ms" },
  { top: "71%", h: 2, bg: "#16BCEB", delay: "55ms" },
  { top: "86%", h: 2.5, bg: "#071C49", delay: "25ms" },
] as const;

/** Circuit traces extending horizontally from the ring's right exit ports toward the right. */
const CIRCUIT_PATHS = [
  { id: "p1", d: "M 24 94 H 174 L 198 70 H 322 L 346 94 H 416", w: 1.3, tone: "#0F295C", signal: true, delay: 0, end: [416, 94] as const },
  { id: "p2", d: "M 36 126 H 236 L 260 102 H 396 L 420 126 H 510 L 538 98 H 696", w: 1.5, tone: "#071C49", signal: true, delay: 0.4, end: [696, 98] as const },
  { id: "p3", d: "M 42 154 H 158 L 178 174 H 344 L 368 150 H 460 L 484 174 H 584", w: 1.2, tone: "#475569", signal: false, delay: 0, end: [584, 174] as const },
  { id: "p4", d: "M 46 190 H 294 L 320 216 H 442 L 468 190 H 638", w: 1.7, tone: "#073BBD", signal: true, delay: 0.8, end: [638, 190] as const },
  { id: "p5", d: "M 48 214 H 146 L 172 240 H 392 L 418 214 H 542 L 566 238 H 652", w: 1.4, tone: "#071C49", signal: true, delay: 1.1, end: [652, 238] as const },
  { id: "p6", d: "M 48 242 H 236 L 262 268 H 496 L 520 244 H 736", w: 1.8, tone: "#0F295C", signal: true, delay: 0.2, end: [736, 244] as const },
  { id: "p7", d: "M 44 274 H 194 L 218 298 H 352 L 378 272 H 492", w: 1.3, tone: "#16BCEB", signal: true, delay: 1.4, end: [492, 272] as const },
  { id: "p8", d: "M 38 304 H 134 L 158 328 H 396 L 420 304 H 612", w: 1.4, tone: "#475569", signal: false, delay: 0, end: [612, 304] as const },
  { id: "p9", d: "M 30 336 H 214 L 242 364 H 416 L 444 336 H 516", w: 1.3, tone: "#073BBD", signal: true, delay: 1.7, end: [516, 336] as const },
  { id: "p10", d: "M 18 370 H 154 L 182 398 H 324 L 352 370 H 468", w: 1.2, tone: "#64748B", signal: false, delay: 0, end: [468, 370] as const },
] as const;

const PACKET_PATHS = [
  "M 36 126 H 236 L 260 102 H 396 L 420 126 H 510 L 538 98 H 696",
  "M 46 190 H 294 L 320 216 H 442 L 468 190 H 638",
  "M 48 242 H 236 L 262 268 H 496 L 520 244 H 736",
  "M 30 336 H 214 L 242 364 H 416 L 444 336 H 516",
] as const;

export default function HeroMechanism() {
  const uid = useId().replace(/:/g, "");
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [outgoingSrc, setOutgoingSrc] = useState<string | null>(null);
  const [glitching, setGlitching] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const ringStageRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const glitchLockRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const packetPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const packetDotRefs = useRef<(SVGGElement | null)[]>([]);

  const clearGlitchTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      clearGlitchTimers();
    };
  }, [clearGlitchTimers]);

  // Pause hero loops & slideshow whenever hero mechanism leaves the viewport.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.08,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const triggerSlide = useCallback(
    (targetIdx?: number) => {
      if (glitchLockRef.current) return;
      const next = targetIdx !== undefined ? targetIdx : (indexRef.current + 1) % HERO_IMAGES.length;
      if (next === indexRef.current) return;

      if (reducedMotion) {
        indexRef.current = next;
        setIndex(next);
        return;
      }

      clearGlitchTimers();
      glitchLockRef.current = true;
      setOutgoingSrc(HERO_IMAGES[indexRef.current].src);
      setGlitching(true);

      timersRef.current.push(
        window.setTimeout(() => {
          indexRef.current = next;
          setIndex(next);
        }, GLITCH_SWAP_MS),
        window.setTimeout(() => {
          setGlitching(false);
          setOutgoingSrc(null);
          glitchLockRef.current = false;
        }, GLITCH_TOTAL_MS),
      );
    },
    [clearGlitchTimers, reducedMotion],
  );

  // Consistent 5-second interval without resetting during glitch transitions.
  useEffect(() => {
    if (!inView || tabHidden || reducedMotion) return;
    const id = window.setInterval(() => {
      triggerSlide();
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [inView, tabHidden, reducedMotion, triggerSlide]);

  // Subtle J.A.R.V.I.S. 3D tilt + specular light tracking (strictly anchored in place).
  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const stage = ringStageRef.current;
    const root = rootRef.current;
    if (!stage || !root) return;

    const rotX = gsap.quickTo(stage, "rotateX", { duration: 0.7, ease: "power3.out" });
    const rotY = gsap.quickTo(stage, "rotateY", { duration: 0.7, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      rotY(nx * 6.5);
      rotX(-ny * 5.2);
      root.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      root.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      gsap.set(stage, { clearProps: "transform" });
    };
  }, [reducedMotion]);

  // Travelling luminous signal packets along circuit pathways (pauses off-screen / hidden tab).
  useEffect(() => {
    if (reducedMotion || !inView || tabHidden) return;
    const lengths = packetPathRefs.current.map((p) => (p ? p.getTotalLength() : 0));
    const durations = [4400, 3800, 5200, 4100];
    const offsets = [0, 0.32, 0.58, 0.16];
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      for (let i = 0; i < PACKET_PATHS.length; i++) {
        const pathEl = packetPathRefs.current[i];
        const dotEl = packetDotRefs.current[i];
        const len = lengths[i];
        if (!pathEl || !dotEl || !len) continue;
        const progress = ((elapsed / durations[i]) + offsets[i]) % 1;
        const pt = pathEl.getPointAtLength(progress * len);
        dotEl.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, tabHidden, reducedMotion]);

  const paused = !inView || tabHidden;
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const deg = i * 5;
    const major = i % 6 === 0;
    const mid = !major && i % 3 === 0;
    const r1 = major ? 168 : mid ? 172 : 175;
    const r2 = 183;
    const [x1, y1] = polar(250, 250, r1, deg);
    const [x2, y2] = polar(250, 250, r2, deg);
    return { x1, y1, x2, y2, major, mid };
  });

  const beadDots = Array.from({ length: 11 }, (_, i) => polar(250, 250, 163, 24 + i * 5.2));
  const innerBeads = Array.from({ length: 9 }, (_, i) => polar(250, 250, 152, 200 + i * 6));

  return (
    <div
      ref={rootRef}
      className={`hero-mech relative w-full select-none ${glitching ? "is-glitching" : ""} ${paused ? "hero-paused" : ""}`}
      style={{ "--mx": "28%", "--my": "46%" } as CSSProperties}
    >
      {/* Subtle interactive cyan ambient glow behind the circular assembly (Reference 01 mood) */}
      <div
        aria-hidden="true"
        className="boot-mech-halo pointer-events-none absolute -top-12 left-4 h-72 w-72 rounded-full opacity-70 blur-3xl transition-opacity duration-500 sm:h-96 sm:w-96 lg:left-16"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, rgba(22, 188, 235, 0.24), rgba(7, 59, 189, 0.08) 55%, transparent 75%)",
        }}
      />

      {/* Coupled Two-Part Assembly: Left Circular Mechanism + Right Horizontal Circuit Spread */}
      <div className="relative flex items-center">
        {/* ============================================================
            LEFT: CIRCULAR MECHANICAL ASSEMBLY + CENTERED SLIDESHOW
            ============================================================ */}
        <div
          className="relative z-20 shrink-0"
          style={{ perspective: "1200px" }}
        >
          <div
            ref={ringStageRef}
            className="relative aspect-square w-[240px] sm:w-[310px] md:w-[348px] lg:w-[426px] xl:w-[458px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Static outer drop shadow disc behind the rotating SVG layers */}
            <div
              aria-hidden="true"
              className="boot-mech-chassis pointer-events-none absolute inset-[2%] rounded-full shadow-[0_18px_36px_rgba(7,28,73,0.14)]"
            />

            {/* Main 3D Ring Chassis & Independent Concentric Layers (stationary during image glitch) */}
            <div
              className="relative h-full w-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              <svg
                viewBox="0 0 500 500"
                fill="none"
                aria-hidden="true"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  <radialGradient id={`${uid}-chassis`} cx="45%" cy="42%" r="58%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                    <stop offset="72%" stopColor="#EFF5FB" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#DCE7F3" stopOpacity="0.92" />
                  </radialGradient>
                  <linearGradient id={`${uid}-actuator`} x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#071C49" />
                    <stop offset="55%" stopColor="#0B2E6B" />
                    <stop offset="100%" stopColor="#16BCEB" />
                  </linearGradient>
                  <linearGradient id={`${uid}-radar`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#16BCEB" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#16BCEB" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id={`${uid}-bezel`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#16BCEB" />
                    <stop offset="50%" stopColor="#073BBD" />
                    <stop offset="100%" stopColor="#071C49" />
                  </linearGradient>
                </defs>

                {/* Subtle outer chassis disc & depth ring */}
                <g className="boot-mech-chassis" style={{ transformOrigin: "250px 250px" }}>
                  <circle cx="250" cy="250" r="240" fill={`url(#${uid}-chassis)`} stroke="#071C49" strokeOpacity="0.1" strokeWidth="1.2" />
                  <circle cx="250" cy="250" r="236" stroke="#16BCEB" strokeOpacity="0.24" strokeWidth="1" />
                </g>

                {/* LAYER 1: Outermost precision calibration ring (CW 72s) */}
                <g className="boot-mech-ring-outer" style={{ transformOrigin: "250px 250px" }}>
                  <g className="jarvis-spin-cw-slow" style={{ transformOrigin: "250px 250px" }}>
                  <circle cx="250" cy="250" r="228" stroke="#475569" strokeOpacity="0.34" strokeWidth="1.1" strokeDasharray="160 22 48 16" />
                  {[0, 90, 180, 270].map((deg) => {
                    const [x1, y1] = polar(250, 250, 224, deg);
                    const [x2, y2] = polar(250, 250, 236, deg);
                    return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#073BBD" strokeWidth="2" strokeLinecap="round" opacity="0.65" />;
                  })}
                  </g>
                </g>

                {/* LAYER 2: Orbital node track with dark-core + bright-halo nodes & chevron (CCW 46s) */}
                <g className="boot-mech-ring-outer" style={{ transformOrigin: "250px 250px" }}>
                  <g className="jarvis-spin-ccw-med" style={{ transformOrigin: "250px 250px" }}>
                  <circle cx="250" cy="250" r="212" stroke="#071C49" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="240 18 110 14" />
                  {/* Prominent dark-core halo nodes (Reference 01 signature) */}
                  {[132, 202, 8].map((deg) => {
                    const [nx, ny] = polar(250, 250, 212, deg);
                    return (
                      <g key={deg}>
                        <circle cx={nx} cy={ny} r="10.5" fill="#FFFFFF" stroke="#071C49" strokeOpacity="0.38" strokeWidth="1.2" />
                        <circle cx={nx} cy={ny} r="6" fill="#071C49" />
                        <circle cx={nx} cy={ny} r="2" fill="#16BCEB" />
                      </g>
                    );
                  })}
                  {/* Open precision ring couplers */}
                  {[282, 54].map((deg) => {
                    const [nx, ny] = polar(250, 250, 212, deg);
                    return (
                      <g key={`open-${deg}`}>
                        <circle cx={nx} cy={ny} r="7.5" fill="#FFFFFF" stroke="#073BBD" strokeWidth="1.6" />
                        <circle cx={nx} cy={ny} r="2.2" fill="#16BCEB" />
                      </g>
                    );
                  })}
                  {/* Orbital directional chevron marker */}
                  <polygon points="246,31 258,38 246,45" fill="#071C49" />
                  </g>
                </g>

                {/* LAYER 3: Segmented dark-steel & royal-blue structural arcs (CW 30s) */}
                <g className="boot-mech-ring-inner" style={{ transformOrigin: "250px 250px" }}>
                  <g className="jarvis-spin-cw-fast" style={{ transformOrigin: "250px 250px" }}>
                  <path d={arcPath(250, 250, 195, -28, 68)} stroke="#071C49" strokeWidth="7.5" strokeLinecap="round" strokeOpacity="0.88" />
                  <path d={arcPath(250, 250, 195, 112, 218)} stroke="#073BBD" strokeWidth="5.5" strokeLinecap="round" strokeOpacity="0.78" />
                  <path d={arcPath(250, 250, 195, 252, 304)} stroke="#16BCEB" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.85" />
                  <path d={arcPath(250, 250, 203, 18, 92)} stroke="#16BCEB" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
                  <path d={arcPath(250, 250, 203, 190, 285)} stroke="#071C49" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.45" />
                  </g>
                </g>

                {/* LAYER 4: 72-tick radial graduation scale + bead arcs (CCW 58s) */}
                <g className="boot-mech-ring-inner" style={{ transformOrigin: "250px 250px" }}>
                  <g className="jarvis-spin-ccw-scale" style={{ transformOrigin: "250px 250px" }}>
                  {ticks.map((t, idx) => (
                    <line
                      key={idx}
                      x1={t.x1}
                      y1={t.y1}
                      x2={t.x2}
                      y2={t.y2}
                      stroke={t.major ? "#071C49" : t.mid ? "#073BBD" : "#64748B"}
                      strokeWidth={t.major ? 2.1 : t.mid ? 1.3 : 0.9}
                      strokeOpacity={t.major ? 0.8 : 0.45}
                      strokeLinecap="round"
                    />
                  ))}
                  {beadDots.map(([bx, by], idx) => (
                    <circle key={`b1-${idx}`} cx={bx} cy={by} r="2.7" fill="#073BBD" fillOpacity={0.55 + (idx % 3) * 0.15} />
                  ))}
                  {innerBeads.map(([bx, by], idx) => (
                    <circle key={`b2-${idx}`} cx={bx} cy={by} r="2.2" fill="#16BCEB" fillOpacity="0.75" />
                  ))}
                  </g>
                </g>

                {/* LAYER 5: Asymmetric heavy actuator collar & status pips (oscillating sweep) */}
                <g className="boot-mech-ring-inner" style={{ transformOrigin: "250px 250px" }}>
                  <g className="jarvis-oscillate" style={{ transformOrigin: "250px 250px" }}>
                  {/* Signature lower-left dark curved mechanical housing block */}
                  <path
                    d={arcPath(250, 250, 152, 118, 178)}
                    stroke={`url(#${uid}-actuator)`}
                    strokeWidth="15"
                    strokeLinecap="round"
                  />
                  {/* Indicator pips embedded inside the actuator housing */}
                  {[132, 148, 164].map((deg, idx) => {
                    const [px, py] = polar(250, 250, 152, deg);
                    return (
                      <circle
                        key={`pip-${idx}`}
                        cx={px}
                        cy={py}
                        r={idx === 1 ? 3.2 : 2.3}
                        fill={idx === 1 ? "#16BCEB" : "#FFFFFF"}
                        fillOpacity={idx === 1 ? 1 : 0.85}
                      />
                    );
                  })}
                  {/* Opposing segmented cyan & navy mechanical collar arcs */}
                  <path d={arcPath(250, 250, 154, -46, 22)} stroke="#071C49" strokeWidth="8" strokeLinecap="butt" strokeOpacity="0.75" strokeDasharray="14 6 24 6" />
                  <path d={arcPath(250, 250, 160, 240, 305)} stroke="#16BCEB" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.8" />
                  </g>
                </g>

                {/* LAYER 6: Inner optical bezel & holographic radar sweep (8.5s CW) */}
                <g className="boot-mech-ring-inner" style={{ transformOrigin: "250px 250px" }}>
                  <circle cx="250" cy="250" r="140" stroke="#071C49" strokeOpacity="0.22" strokeWidth="1.2" />
                  <circle cx="250" cy="250" r="134" stroke={`url(#${uid}-bezel)`} strokeWidth="3.5" />
                  <g className="jarvis-radar" style={{ transformOrigin: "250px 250px" }}>
                    <path
                      d={arcPath(250, 250, 138, 0, 72)}
                      stroke={`url(#${uid}-radar)`}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <circle cx="388" cy="250" r="3" fill="#16BCEB" />
                  </g>
                </g>
              </svg>

              {/* ============================================================
                  CENTER CIRCULAR OPENING — EXISTING 3 HERO SLIDESHOW PHOTOS
                  Cropped circularly inside the mechanical aperture (r=130 / 52%)
                  ============================================================ */}
              <div
                role="region"
                aria-roledescription="carousel"
                aria-label="Portrait slideshow of Md. Robayet Hossain"
                className="boot-mech-core absolute top-1/2 left-1/2 h-[52.4%] w-[52.4%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-[3px] shadow-[0_8px_24px_rgba(7,28,73,0.2)]"
              >
                <div className="glitch-photo-core relative h-full w-full overflow-hidden rounded-full bg-offwhite">
                  {HERO_IMAGES.map((img, i) => (
                    <div
                      key={img.src}
                      className={`hero-slide absolute inset-0 ${i === index ? "is-active" : ""}`}
                      aria-hidden={i !== index}
                    >
                      <Image
                        src={img.src}
                        alt={i === index ? img.alt : ""}
                        fill
                        sizes="(max-width: 640px) 160px, (max-width: 1024px) 220px, 280px"
                        className="object-cover object-top"
                        priority
                      />
                    </div>
                  ))}

                  {/* Spider-Verse cyan + royal RGB separation ghosts */}
                  {outgoingSrc && (
                    <>
                      <div
                        aria-hidden="true"
                        className="glitch-ghost-cyan pointer-events-none absolute inset-0 mix-blend-screen"
                      >
                        <Image
                          src={outgoingSrc}
                          alt=""
                          fill
                          sizes="280px"
                          className="object-cover object-top"
                          style={{ filter: "sepia(1) saturate(4.5) hue-rotate(155deg) brightness(1.08)" }}
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="glitch-ghost-royal pointer-events-none absolute inset-0 mix-blend-multiply"
                      >
                        <Image
                          src={outgoingSrc}
                          alt=""
                          fill
                          sizes="280px"
                          className="object-cover object-top"
                          style={{ filter: "sepia(1) saturate(4) hue-rotate(205deg) brightness(0.75)" }}
                        />
                      </div>
                    </>
                  )}

                  {/* Recessed optical bezel shadow & subtle glass highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_8px_22px_rgba(7,28,73,0.24),inset_0_-4px_12px_rgba(22,188,235,0.18)]"
                  />

                  {/* Glitch Phase 1–2 scanlines, flash & slice tear bars */}
                  <div
                    aria-hidden="true"
                    className="glitch-scanline-overlay pointer-events-none absolute inset-0 opacity-0"
                    style={{
                      background:
                        "repeating-linear-gradient(0deg, rgba(7,28,73,0.34) 0 1px, transparent 1px 4px)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="glitch-flash-overlay pointer-events-none absolute inset-0 bg-cyan-bright opacity-0 mix-blend-screen"
                  />
                  {SLICE_TEAR_BARS.map((bar, i) => (
                    <div
                      key={i}
                      aria-hidden="true"
                      className="glitch-tear-bar pointer-events-none absolute -left-[8%] w-[116%] opacity-0"
                      style={{
                        top: bar.top,
                        height: bar.h,
                        backgroundColor: bar.bg,
                        animationDelay: bar.delay,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            RIGHT: HORIZONTAL ELECTRONIC CIRCUIT SYSTEM (Reference 01)
            Coupled seamlessly behind the ring's right exit ports
            ============================================================ */}
        <div className="boot-mech-circuits relative z-10 -ml-10 min-w-0 flex-1 overflow-hidden sm:-ml-12 lg:-ml-16">
          <svg
            viewBox="0 0 760 460"
            fill="none"
            aria-hidden="true"
            preserveAspectRatio="xMinYMid slice"
            className="h-[210px] w-full sm:h-[270px] md:h-auto md:max-h-[420px]"
          >
            <defs>
              <linearGradient id={`${uid}-bridge-tab`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#16BCEB" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#073BBD" stopOpacity="0.08" />
              </linearGradient>
            </defs>

            {/* INNER BRIDGE & CHEVRON COUPLERS (stationary during image glitch) */}
            <g>
              {/* Translucent cyan stepped coupling bars emerging from the ring */}
              <rect x="10" y="168" width="66" height="12" rx="3" fill={`url(#${uid}-bridge-tab)`} />
              <rect x="28" y="188" width="96" height="16" rx="4" fill="#16BCEB" fillOpacity="0.2" />
              <rect x="52" y="210" width="76" height="24" rx="5" fill="#073BBD" fillOpacity="0.14" />
              <rect x="88" y="220" width="38" height="28" rx="6" fill="#16BCEB" fillOpacity="0.28" />
              <rect x="14" y="246" width="84" height="14" rx="3" fill={`url(#${uid}-bridge-tab)`} />

              {/* Upper directional chevron stream (>>>>>>) right of the ring */}
              {Array.from({ length: 7 }, (_, idx) => {
                const cx = 62 + idx * 14;
                return (
                  <polyline
                    key={`chev-top-${idx}`}
                    points={`${cx},104 ${cx + 7},113 ${cx},122`}
                    stroke="#073BBD"
                    strokeOpacity={0.35 + (idx % 3) * 0.14}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="chevron-pulse"
                    style={{ animationDelay: `${idx * 130}ms` }}
                  />
                );
              })}

              {/* Lower-left directional chevron stream (>>>>>>) */}
              {Array.from({ length: 5 }, (_, idx) => {
                const cx = 104 + idx * 13;
                return (
                  <polyline
                    key={`chev-bot-${idx}`}
                    points={`${cx},348 ${cx + 6},356 ${cx},364`}
                    stroke="#073BBD"
                    strokeOpacity={0.3 + (idx % 2) * 0.16}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="chevron-pulse"
                    style={{ animationDelay: `${idx * 150 + 300}ms` }}
                  />
                );
              })}

              {/* Vertical micro-header pins near ring exit */}
              <g stroke="#071C49" strokeWidth="1.6" strokeOpacity="0.65">
                {Array.from({ length: 6 }, (_, i) => (
                  <line key={`hdr1-${i}`} x1={126 + i * 6} y1="168" x2={126 + i * 6} y2="177" />
                ))}
                {Array.from({ length: 5 }, (_, i) => (
                  <line key={`hdr2-${i}`} x1={328 + i * 6} y1="230" x2={328 + i * 6} y2="239" />
                ))}
              </g>
            </g>

            {/* MAIN PCB CIRCUIT TRACES + SIGNAL PULSES */}
            <g>
              {CIRCUIT_PATHS.map((p) => (
                <g key={p.id}>
                  <path
                    d={p.d}
                    stroke={p.tone}
                    strokeWidth={p.w}
                    strokeOpacity="0.62"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {p.signal && (
                    <path
                      d={p.d}
                      stroke="#16BCEB"
                      strokeWidth={p.w + 0.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="trace-signal"
                      style={{ animationDelay: `${p.delay}s` }}
                    />
                  )}
                  {/* Terminal pad circles */}
                  <circle
                    cx={p.end[0]}
                    cy={p.end[1]}
                    r="4"
                    fill="#FFFFFF"
                    stroke={p.tone}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={p.end[0]}
                    cy={p.end[1]}
                    r="1.6"
                    fill="#16BCEB"
                    className="node-pulse"
                    style={{ animationDelay: `${p.delay}s` }}
                  />
                </g>
              ))}

              {/* Right mid directional chevron array (>>>>>>) */}
              {Array.from({ length: 6 }, (_, idx) => {
                const cx = 486 + idx * 17;
                return (
                  <polyline
                    key={`chev-right-${idx}`}
                    points={`${cx},258 ${cx + 9},271 ${cx},284`}
                    stroke="#073BBD"
                    strokeOpacity={0.28 + (idx % 3) * 0.14}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="chevron-pulse"
                    style={{ animationDelay: `${idx * 140 + 500}ms` }}
                  />
                );
              })}

              {/* Series SMD Resistor / Chip Arrays ([][][]) */}
              {/* Upper SMD chain on y=102 */}
              <g>
                {[276, 294, 312].map((sx, idx) => (
                  <rect
                    key={`smd-a-${idx}`}
                    x={sx}
                    y="97"
                    width="12"
                    height="10"
                    rx="1.5"
                    stroke="#071C49"
                    strokeWidth="1.2"
                    className="smd-pulse"
                    style={{ animationDelay: `${idx * 220}ms` }}
                  />
                ))}
              </g>
              {/* Mid-right SMD chain on y=214 */}
              <g>
                {[424, 442, 460, 478].map((sx, idx) => (
                  <rect
                    key={`smd-b-${idx}`}
                    x={sx}
                    y="209"
                    width="12"
                    height="10"
                    rx="1.5"
                    stroke="#073BBD"
                    strokeWidth="1.2"
                    className="smd-pulse"
                    style={{ animationDelay: `${idx * 200 + 400}ms` }}
                  />
                ))}
              </g>
              {/* Lower SMD chain on y=328 */}
              <g>
                {[268, 286, 304].map((sx, idx) => (
                  <rect
                    key={`smd-c-${idx}`}
                    x={sx}
                    y="323"
                    width="12"
                    height="10"
                    rx="1.5"
                    stroke="#071C49"
                    strokeWidth="1.2"
                    className="smd-pulse"
                    style={{ animationDelay: `${idx * 220 + 800}ms` }}
                  />
                ))}
              </g>

              {/* Inline Micro-dot data strips (........) */}
              {[
                { x: 184, y: 152, count: 7 },
                { x: 386, y: 182, count: 5 },
                { x: 388, y: 292, count: 8 },
                { x: 162, y: 344, count: 6 },
              ].map((strip, si) =>
                Array.from({ length: strip.count }, (_, di) => (
                  <circle
                    key={`dot-${si}-${di}`}
                    cx={strip.x + di * 6.5}
                    cy={strip.y}
                    r="1.4"
                    fill={di % 2 === 0 ? "#073BBD" : "#16BCEB"}
                    fillOpacity="0.65"
                  />
                )),
              )}

              {/* Calibration slash symbols (⊘) and double-ring precision nodes */}
              {[
                { x: 204, y: 120, r: 7 },
                { x: 358, y: 80, r: 6.5 },
                { x: 516, y: 166, r: 6.5 },
                { x: 432, y: 368, r: 7 },
              ].map((c, idx) => (
                <g key={`cal-${idx}`} stroke="#071C49" strokeOpacity="0.55" strokeWidth="1.15">
                  <circle cx={c.x} cy={c.y} r={c.r} fill="#FFFFFF" />
                  <line x1={c.x - c.r * 1.2} y1={c.y + c.r * 1.2} x2={c.x + c.r * 1.2} y2={c.y - c.r * 1.2} />
                </g>
              ))}

              {/* Double-ringed junction vias */}
              {[
                [248, 214, 7],
                [424, 154, 7.5],
                [532, 208, 6.5],
                [356, 356, 8],
              ].map(([vx, vy, vr], idx) => (
                <g key={`via-${idx}`}>
                  <circle cx={vx} cy={vy} r={vr} fill="#FFFFFF" stroke="#073BBD" strokeWidth="1.5" />
                  <circle cx={vx} cy={vy} r={vr * 0.4} fill="#16BCEB" className="node-pulse" style={{ animationDelay: `${idx * 0.4}s` }} />
                </g>
              ))}

              {/* Microchip IC Node at (142, 214) */}
              <g transform="translate(132, 204)">
                <rect x="0" y="0" width="22" height="20" rx="3" fill="#FFFFFF" stroke="#071C49" strokeWidth="1.5" />
                <rect x="5" y="5" width="12" height="10" rx="1.5" fill="#16BCEB" fillOpacity="0.22" stroke="#073BBD" strokeWidth="1" />
                <circle cx="11" cy="10" r="2.2" fill="#16BCEB" className="node-pulse" />
              </g>

              {/* Reference paths + travelling luminous signal packets */}
              {PACKET_PATHS.map((d, idx) => (
                <g key={`pkt-${idx}`}>
                  <path
                    ref={(el) => {
                      packetPathRefs.current[idx] = el;
                    }}
                    d={d}
                    stroke="none"
                    fill="none"
                  />
                  <g
                    ref={(el) => {
                      packetDotRefs.current[idx] = el;
                    }}
                    className="packet-dot"
                  >
                    <circle r="6.2" fill="#16BCEB" fillOpacity="0.18" />
                    <circle r="4.2" fill="#16BCEB" fillOpacity="0.36" />
                    <circle r="2.4" fill="#16BCEB" />
                    <circle r="1" fill="#FFFFFF" />
                  </g>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>

    </div>
  );
}
