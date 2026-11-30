"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Code2, Cpu, Keyboard, Megaphone, Wifi } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CircuitBoard, CircuitCorner, Dots, Gear, GearCluster, PythonLogo, Reveal, TraceStrip } from "./decor";

/** Real Python logo on a white chip — the logo's own blue would wash out
 *  inside the dark cogwell / coloured centre card, so it gets a white disc
 *  (like an app icon) while the mark itself stays the official two-snake logo. */
function PythonLogoIcon({
  className = "",
  "aria-hidden": ariaHidden,
}: {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-white shadow-[inset_0_1px_2px_rgba(7,28,73,0.28)] ${className}`}
      aria-hidden={ariaHidden}
    >
      <PythonLogo className="h-[72%] w-[72%]" />
    </span>
  );
}

const CARDS = [
  {
    icon: PythonLogoIcon,
    title: "Python",
    text: "My first programming language — the basics, used in club work.",
    level: "Basic",
    color: "#1D4ED8",
    highlight: "#3B82F6",
    deep: "#1E3A8A",
  },
  {
    icon: Code2,
    title: "HTML",
    text: "The web's building blocks — the basics, used for this site.",
    level: "Basic",
    color: "#0369A1",
    highlight: "#0EA5E9",
    deep: "#0C4A6E",
  },
  {
    icon: Cpu,
    title: "Arduino",
    text: "Development exposure through club robots and competitions.",
    level: "Exposure",
    color: "#0E7490",
    highlight: "#16BCEB",
    deep: "#164E63",
  },
  {
    icon: Wifi,
    title: "ESP32",
    text: "Development exposure through club robots and competitions.",
    level: "Exposure",
    color: "#1E40AF",
    highlight: "#3B82F6",
    deep: "#172554",
  },
  {
    icon: Keyboard,
    title: "Prompt Engineering",
    text: "User-provided experience — no proficiency claimed.",
    level: "Experience",
    color: "#0284C7",
    highlight: "#38BDF8",
    deep: "#075985",
  },
  {
    icon: Megaphone,
    title: "Media & Organization",
    text: "Event organization, social media, and promotional content.",
    level: "Experience",
    color: "#155E75",
    highlight: "#22D3EE",
    deep: "#083344",
  },
] as const;

/* Vertically elongated hexagon geometry inside 1000x860 viewBox */
const VERTICES = [
  { x: 500, y: 154, pos: "left-1/2 top-[17.91%]", label: "top" },
  { x: 760, y: 286, pos: "left-[76%] top-[33.26%]", label: "right" },
  { x: 760, y: 574, pos: "left-[76%] top-[66.74%]", label: "right" },
  { x: 500, y: 706, pos: "left-1/2 top-[82.09%]", label: "bottom" },
  { x: 240, y: 574, pos: "left-[24%] top-[66.74%]", label: "left" },
  { x: 240, y: 286, pos: "left-[24%] top-[33.26%]", label: "left" },
] as const;

const LABEL_CLS: Record<string, string> = {
  top: "absolute bottom-full left-1/2 mb-3.5 w-[200px] -translate-x-1/2 text-center",
  bottom: "absolute top-full left-1/2 mt-3.5 w-[200px] -translate-x-1/2 text-center",
  left: "absolute right-full top-1/2 mr-4 w-[160px] -translate-y-1/2 text-right",
  right: "absolute left-full top-1/2 ml-4 w-[160px] -translate-y-1/2 text-left",
};

/**
 * Builds a closed SVG path with smooth corner fillets around all 6 hexagon vertices
 * so articulated chain links transition cleanly around every corner sprocket.
 */
function buildFilletedHexPath(points: readonly { x: number; y: number }[], fillet = 26): string {
  const n = points.length;
  const cmds: string[] = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];

    const v1x = prev.x - curr.x;
    const v1y = prev.y - curr.y;
    const len1 = Math.hypot(v1x, v1y);

    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const len2 = Math.hypot(v2x, v2y);

    const pInX = curr.x + (v1x / len1) * fillet;
    const pInY = curr.y + (v1y / len1) * fillet;
    const pOutX = curr.x + (v2x / len2) * fillet;
    const pOutY = curr.y + (v2y / len2) * fillet;

    cmds.push(i === 0 ? `M ${pInX.toFixed(2)} ${pInY.toFixed(2)}` : `L ${pInX.toFixed(2)} ${pInY.toFixed(2)}`);
    cmds.push(`Q ${curr.x} ${curr.y} ${pOutX.toFixed(2)} ${pOutY.toFixed(2)}`);
  }
  cmds.push("Z");
  return cmds.join(" ");
}

const CHAIN_D = buildFilletedHexPath(VERTICES, 26);

const N_CHAIN_LINKS = 64; // 32 inner links + 32 outer links alternating smoothly around path
const CHAIN_LINK_HALF_SPAN = 12.6;
const GEAR_TEETH = 12;
const GEAR_REV_MS = 14000;

/**
 * Generates the exact 12-tooth mechanical gear silhouette matching the reference
 * cogwheel image: innerR/outerR ≈ 0.818, root half-angle ±11°, tip ±7°.
 */
function buildReferenceCogPath(cx: number, cy: number, outerR: number, innerR: number, teeth = GEAR_TEETH): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const pt = (r: number, deg: number): [number, number] => {
    const rad = toRad(deg);
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };

  const step = 360 / teeth;
  const parts: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const center = i * step - 90;
    const gapStart = center - step / 2;
    const rootL = center - 11;
    const tipL = center - 7;
    const tipR = center + 7;
    const rootR = center + 11;
    const gapEnd = center + step / 2;

    const [gsX, gsY] = pt(innerR, gapStart);
    const [rlX, rlY] = pt(innerR, rootL);
    const [tlX, tlY] = pt(outerR, tipL);
    const [trX, trY] = pt(outerR, tipR);
    const [rrX, rrY] = pt(innerR, rootR);
    const [geX, geY] = pt(innerR, gapEnd);

    if (i === 0) {
      parts.push(`M ${gsX.toFixed(2)} ${gsY.toFixed(2)}`);
    }
    parts.push(`A ${innerR.toFixed(2)} ${innerR.toFixed(2)} 0 0 1 ${rlX.toFixed(2)} ${rlY.toFixed(2)}`);
    parts.push(`L ${tlX.toFixed(2)} ${tlY.toFixed(2)}`);
    parts.push(`A ${outerR.toFixed(2)} ${outerR.toFixed(2)} 0 0 1 ${trX.toFixed(2)} ${trY.toFixed(2)}`);
    parts.push(`L ${rrX.toFixed(2)} ${rrY.toFixed(2)}`);
    parts.push(`A ${innerR.toFixed(2)} ${innerR.toFixed(2)} 0 0 1 ${geX.toFixed(2)} ${geY.toFixed(2)}`);
  }

  parts.push("Z");
  return parts.join(" ");
}

/**
 * Dual-layer CogwheelIcon:
 * 1. Outer rotating SVG cogwheel bezel with gradient finish, machined groove, and dowel pins.
 * 2. Static ambient circular depth disc behind the gear (GPU-cached box-shadow, no CSS blur filter on spin).
 * 3. Stationary centered circular well + upright skill logo outside the rotating layer.
 */
function CogwheelIcon({
  size = 78,
  color,
  highlight,
  deep,
  spinClass,
  gearRef,
  children,
}: {
  size?: number;
  color: string;
  highlight: string;
  deep: string;
  spinClass?: string;
  gearRef?: (el: SVGSVGElement | null) => void;
  children?: ReactNode;
}) {
  const uid = useId().replace(/:/g, "");
  const cx = size / 2;
  const cy = size / 2;
  const outerR = Number((size * 0.46).toFixed(2));
  const innerR = Number((outerR * 0.818).toFixed(2));
  const grooveR = Number((innerR * 0.81).toFixed(2));
  const innerGrooveR = Number((grooveR - size * 0.014).toFixed(2));
  const rivetR = innerR * 0.69;
  const pad = Math.ceil(size * 0.08);
  const viewMin = -pad;
  const viewSpan = size + pad * 2;

  const gearPath = useMemo(() => buildReferenceCogPath(cx, cy, outerR, innerR), [cx, cy, outerR, innerR]);

  const hubPx = Math.round(size * 0.45);
  const shadowSize = Math.round(size * 0.72);
  const rivetAngles = [0, 60, 120, 180, 240, 300];

  return (
    <span
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      {/* Static GPU-cached soft circular depth shadow behind rotating cog */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full transition-shadow duration-300 shadow-[0_10px_22px_rgba(7,28,73,0.2)] group-hover:shadow-[0_16px_30px_rgba(7,28,73,0.28)]"
        style={{ width: shadowSize, height: shadowSize }}
      />

      {/* LAYER 1: Outer rotating cogwheel border only */}
      <svg
        ref={gearRef}
        width={size}
        height={size}
        viewBox={`${viewMin} ${viewMin} ${viewSpan} ${viewSpan}`}
        fill="none"
        aria-hidden="true"
        className={`relative block shrink-0 ${spinClass ?? ""}`}
        style={{ willChange: "transform" }}
      >
        <defs>
          <linearGradient id={`${uid}-face`} x1="15%" y1="10%" x2="88%" y2="92%">
            <stop offset="0%" stopColor={highlight} />
            <stop offset="48%" stopColor={color} />
            <stop offset="100%" stopColor={deep} />
          </linearGradient>
          <linearGradient id={`${uid}-bevel`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#071C49" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <path d={gearPath} fill={`url(#${uid}-face)`} />
        <path
          d={gearPath}
          fill="none"
          stroke={`url(#${uid}-bevel)`}
          strokeWidth={Number((size * 0.018).toFixed(2))}
          strokeLinejoin="round"
        />

        <circle
          cx={cx}
          cy={cy}
          r={grooveR}
          fill="none"
          stroke="#071C49"
          strokeOpacity="0.24"
          strokeWidth={Number((size * 0.02).toFixed(2))}
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerGrooveR}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.2"
          strokeWidth={Number((size * 0.01).toFixed(2))}
        />

        {rivetAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const rx = Number((cx + rivetR * Math.cos(rad)).toFixed(2));
          const ry = Number((cy + rivetR * Math.sin(rad)).toFixed(2));
          return (
            <g key={deg}>
              <circle cx={rx} cy={ry} r={Number((size * 0.025).toFixed(2))} fill="#071C49" fillOpacity="0.28" />
              <circle cx={rx} cy={ry} r={Number((size * 0.015).toFixed(2))} fill="#FFFFFF" fillOpacity="0.48" />
            </g>
          );
        })}
      </svg>

      {/* LAYER 2: Stationary centered circular well + stationary upright skill logo */}
      <span
        className="pointer-events-none absolute flex items-center justify-center rounded-full border border-white/30 text-white shadow-[inset_0_2px_6px_rgba(7,28,73,0.45),0_2px_6px_rgba(7,28,73,0.28)]"
        style={{
          width: hubPx,
          height: hubPx,
          background: `radial-gradient(circle at 35% 30%, ${color}, ${deep})`,
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2px] rounded-full border border-white/15"
        />
        {children}
      </span>
    </span>
  );
}

interface PathSample {
  x: number;
  y: number;
  deg: number;
}

interface LinkTransforms {
  translate: SVGTransform;
  rotate: SVGTransform;
}

export default function Skills() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const diagramRef = useRef<HTMLDivElement>(null);
  const svgRootRef = useRef<SVGSVGElement>(null);
  const chainPathRef = useRef<SVGPathElement>(null);
  const innerLinkRefs = useRef<(SVGGElement | null)[]>([]);
  const outerLinkRefs = useRef<(SVGGElement | null)[]>([]);
  const linkTransformsRef = useRef<(LinkTransforms | null)[]>([]);
  const gearRefs = useRef<(SVGSVGElement | null)[]>([]);
  const chainSamplesRef = useRef<PathSample[]>([]);
  const elapsedMsRef = useRef<number>(0);

  const lastSectorRef = useRef(0);
  const manualPausedRef = useRef(false);
  const manualTimerRef = useRef(0);

  const manualSelect = useCallback((i: number) => {
    manualPausedRef.current = true;
    if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
    manualTimerRef.current = window.setTimeout(() => {
      manualPausedRef.current = false;
    }, 6000);
    setActive(i);
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = diagramRef.current;
    if (!el || reducedMotion) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
    };
  }, [reducedMotion]);

  // Update all gears & chain link native SVGTransforms without string parsing or GC per frame
  const applyTransmissionState = useCallback((elapsedMs: number) => {
    const samples = chainSamplesRef.current;
    const sampleCount = samples.length;
    if (sampleCount === 0) return;

    const safeElapsed = Math.max(0, elapsedMs);
    const gearRevFrac = (((safeElapsed / GEAR_REV_MS) % 1) + 1) % 1;
    const gearDeg = gearRevFrac * 360;

    for (let g = 0; g < CARDS.length; g++) {
      const gearEl = gearRefs.current[g];
      if (gearEl) {
        gearEl.style.transform = `rotate(${gearDeg.toFixed(2)}deg)`;
      }
    }

    const chainProgress = ((((safeElapsed / GEAR_REV_MS) * (GEAR_TEETH / N_CHAIN_LINKS)) % 1) + 1) % 1;
    const linkXforms = linkTransformsRef.current;

    for (let k = 0; k < N_CHAIN_LINKS; k++) {
      const linkFrac = (((chainProgress + k / N_CHAIN_LINKS) % 1) + 1) % 1;
      const floatIdx = linkFrac * sampleCount;
      const baseIdx = Math.floor(floatIdx);
      const i0 = ((baseIdx % sampleCount) + sampleCount) % sampleCount;
      const i1 = (i0 + 1) % sampleCount;
      const alpha = floatIdx - baseIdx;

      const s0 = samples[i0];
      const s1 = samples[i1];
      if (!s0 || !s1) continue;
      const x = s0.x + (s1.x - s0.x) * alpha;
      const y = s0.y + (s1.y - s0.y) * alpha;

      let dDeg = s1.deg - s0.deg;
      if (dDeg > 180) dDeg -= 360;
      if (dDeg < -180) dDeg += 360;
      const deg = s0.deg + dDeg * alpha;

      const xform = linkXforms[k];
      if (xform) {
        xform.translate.setTranslate(x, y);
        xform.rotate.setRotate(deg, 0, 0);
      }
    }
  }, []);

  // Pre-sample chain path LUT & initialize native SVGTransform handles once on mount.
  // Desktop only: the diagram is display:none below lg and its loop never runs
  // there, so skip the 3k+ geometry calls on phones.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const svgRoot = svgRootRef.current;
    const chainPath = chainPathRef.current;
    if (!svgRoot || !chainPath) return;

    const totalLen = chainPath.getTotalLength();
    const SAMPLES = 1536;
    const lut: PathSample[] = new Array(SAMPLES);

    for (let i = 0; i < SAMPLES; i++) {
      const len = (i / SAMPLES) * totalLen;
      const pt = chainPath.getPointAtLength(len);
      const ahead = chainPath.getPointAtLength((len + 2.5) % totalLen);
      const deg = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
      lut[i] = { x: pt.x, y: pt.y, deg };
    }
    chainSamplesRef.current = lut;

    const handles: (LinkTransforms | null)[] = new Array(N_CHAIN_LINKS).fill(null);
    let innerIdx = 0;
    let outerIdx = 0;
    for (let k = 0; k < N_CHAIN_LINKS; k++) {
      const el = k % 2 === 1 ? outerLinkRefs.current[outerIdx++] : innerLinkRefs.current[innerIdx++];
      if (!el) continue;
      const list = el.transform.baseVal;
      list.clear();
      const translate = svgRoot.createSVGTransform();
      translate.setTranslate(0, 0);
      const rotate = svgRoot.createSVGTransform();
      rotate.setRotate(0, 0, 0);
      list.appendItem(translate);
      list.appendItem(rotate);
      handles[k] = { translate, rotate };
    }
    linkTransformsRef.current = handles;

    applyTransmissionState(elapsedMsRef.current);
  }, [applyTransmissionState]);

  // Synchronized 60fps transmission loop on desktop when visible
  useEffect(() => {
    if (!inView || tabHidden || reducedMotion) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let raf = 0;
    let last: number | null = null;

    const tick = (now: number) => {
      if (last !== null) {
        const dt = Math.min(50, Math.max(0, now - last));
        elapsedMsRef.current += dt;
      }
      last = now;

      const elapsed = elapsedMsRef.current;
      applyTransmissionState(elapsed);

      // Lightweight integer sector cycling for the center detail card (zero DOM queries)
      const sector = Math.floor(((elapsed % GEAR_REV_MS) / GEAR_REV_MS) * CARDS.length) % CARDS.length;
      if (sector !== lastSectorRef.current) {
        lastSectorRef.current = sector;
        if (!manualPausedRef.current) setActive(sector);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, tabHidden, reducedMotion, applyTransmissionState]);

  const activeCard = CARDS[active];
  const ActiveIcon = activeCard.icon;
  const shown = inView || reducedMotion;

  const innerCount = Math.ceil(N_CHAIN_LINKS / 2);
  const outerCount = Math.floor(N_CHAIN_LINKS / 2);

  return (
    <section id="skills" className="relative scroll-mt-20 overflow-hidden bg-white py-[126px] lg:py-[174px]">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 hidden opacity-[0.08] lg:block">
        <CircuitCorner className="h-[180px] w-[180px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 hidden opacity-[0.08] lg:block">
        <CircuitCorner flip className="h-[180px] w-[180px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-2 right-2 hidden opacity-[0.06] lg:block">
        <GearCluster className="h-[260px] w-[260px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 hidden opacity-[0.05] lg:block">
        <CircuitBoard className="h-[280px] w-[280px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-[30%] left-3 hidden opacity-[0.05] lg:block">
        <Gear spin="rev" className="h-[130px] w-[130px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-[24%] right-4 hidden opacity-[0.35] lg:block">
        <Dots tone="cyan" className="h-[170px] w-[110px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-[52%] right-6 hidden opacity-[0.05] lg:block">
        <Gear className="h-[120px] w-[120px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 opacity-[0.07] lg:block">
        <TraceStrip className="h-[60px] w-[240px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="mx-auto max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl">
              Skills that power <span className="text-royal">my robots.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-slate-text">
              What I work with today — stated plainly, with no percentage bars or
              invented proficiency scores.
            </p>
          </div>
        </Reveal>

        {/* Taller vertical hexagon sprocket & articulated roller chain diagram — desktop */}
        <div ref={diagramRef} className="relative mx-auto mt-16 hidden max-w-[860px] lg:block">
          <div className="relative aspect-[1000/860] w-full" style={{ contain: "layout paint" }}>
            <svg
              ref={svgRootRef}
              className="absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 1000 860"
              fill="none"
              aria-hidden="true"
            >
              {/* Invisible geometry track for LUT sampling */}
              <path ref={chainPathRef} d={CHAIN_D} fill="none" />

              {/* Articulated roller chain — Inner Link Plates & Roller Barrels */}
              <g style={{ opacity: shown ? 1 : 0, transition: "opacity 0.6s ease 0.15s" }}>
                {Array.from({ length: innerCount }, (_, idx) => (
                  <g
                    key={`inner-${idx}`}
                    ref={(el) => {
                      innerLinkRefs.current[idx] = el;
                    }}
                  >
                    <circle cx={-CHAIN_LINK_HALF_SPAN} cy="0" r="4.6" fill="#0F172A" />
                    <circle cx={CHAIN_LINK_HALF_SPAN} cy="0" r="4.6" fill="#0F172A" />
                    <path
                      d="M -12.4 -4.8 C -6.8 -4.8 -5 -3.1 0 -3.1 C 5 -3.1 6.8 -4.8 12.4 -4.8 A 4.8 4.8 0 0 1 12.4 4.8 C 6.8 4.8 5 3.1 0 3.1 C -5 3.1 -6.8 4.8 -12.4 4.8 A 4.8 4.8 0 0 1 -12.4 -4.8 Z"
                      fill="#64748B"
                      stroke="#334155"
                      strokeWidth="1"
                    />
                    <path
                      d="M -9 -2.7 C -4.2 -2.4 4.2 -2.4 9 -2.7"
                      stroke="#CBD5E1"
                      strokeOpacity="0.6"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
              </g>

              {/* Articulated roller chain — Outer Side Plates & Connecting Pins */}
              <g style={{ opacity: shown ? 1 : 0, transition: "opacity 0.6s ease 0.22s" }}>
                {Array.from({ length: outerCount }, (_, idx) => (
                  <g
                    key={`outer-${idx}`}
                    ref={(el) => {
                      outerLinkRefs.current[idx] = el;
                    }}
                  >
                    <path
                      d="M -12.6 -5.8 C -7.2 -5.8 -4.8 -3.8 0 -3.8 C 4.8 -3.8 7.2 -5.8 12.6 -5.8 A 5.8 5.8 0 0 1 12.6 5.8 C 7.2 5.8 4.8 3.8 0 3.8 C -4.8 3.8 -7.2 5.8 -12.6 5.8 A 5.8 5.8 0 0 1 -12.6 -5.8 Z"
                      fill="#1E3A8A"
                      stroke="#071C49"
                      strokeWidth="1.05"
                    />
                    <path
                      d="M -9.5 -3.5 C -4.2 -3.1 4.2 -3.1 9.5 -3.5"
                      stroke="#93C5FD"
                      strokeOpacity="0.55"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                    />
                    <circle cx={-CHAIN_LINK_HALF_SPAN} cy="0" r="2.5" fill="#E2E8F0" stroke="#071C49" strokeWidth="0.75" />
                    <circle cx={-CHAIN_LINK_HALF_SPAN} cy="0" r="1" fill="#071C49" />
                    <circle cx={CHAIN_LINK_HALF_SPAN} cy="0" r="2.5" fill="#E2E8F0" stroke="#071C49" strokeWidth="0.75" />
                    <circle cx={CHAIN_LINK_HALF_SPAN} cy="0" r="1" fill="#071C49" />
                  </g>
                ))}
              </g>
            </svg>

            {/* Centre detail card */}
            <div className="absolute top-1/2 left-1/2 z-10 w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-[24px] bg-white p-5 text-center shadow-[0_20px_48px_rgba(7,28,73,0.14)] ring-1 ring-navy/8">
              <div key={active} className="skill-center-swap">
                <span
                  className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: activeCard.color }}
                >
                  <ActiveIcon className="h-6 w-6 text-white" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-[19px] leading-tight font-bold text-navy">{activeCard.title}</h3>
                <span className="mt-2 inline-block rounded-full bg-navy/5 px-2.5 py-1 text-[11px] font-semibold text-navy/70">
                  {activeCard.level}
                </span>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-text">{activeCard.text}</p>
              </div>
            </div>

            {/* Cogwheel skill nodes — hover scales cleanly without any blue border/outline */}
            {CARDS.map((c, i) => {
              const Icon = c.icon;
              const v = VERTICES[i];
              return (
                <div
                  key={c.title}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 ${v.pos}`}
                >
                  <div
                    className={shown ? "skill-node-pop" : "opacity-0"}
                    style={{ animationDelay: `${i * 55}ms` }}
                  >
                    <button
                      type="button"
                      className="group relative flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40 focus-visible:ring-offset-4"
                      style={{ "--node-color": c.color } as CSSProperties}
                      onMouseEnter={() => manualSelect(i)}
                      onFocus={() => manualSelect(i)}
                      onClick={() => manualSelect(i)}
                      aria-label={`${c.title} — ${c.level}`}
                    >
                      <span className={`pointer-events-none block ${LABEL_CLS[v.label]}`}>
                        <span
                          className={`block font-display text-[15px] leading-tight font-bold transition-colors duration-300 group-hover:text-[var(--node-color)] ${
                            active === i ? "text-[var(--node-color)]" : "text-navy"
                          }`}
                        >
                          {c.title}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] font-medium text-slate-text/80">{c.level}</span>
                      </span>

                      <span className="cog-node inline-flex h-[78px] w-[78px] items-center justify-center group-hover:scale-[1.12]">
                        <CogwheelIcon
                          size={78}
                          color={c.color}
                          highlight={c.highlight}
                          deep={c.deep}
                          gearRef={(el) => {
                            gearRefs.current[i] = el;
                          }}
                        >
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </CogwheelIcon>
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stacked list — phones and tablets */}
        <div className="mt-12 grid gap-4 lg:hidden">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            const spinClass = i % 2 === 0 ? "cog-spin-cw" : "cog-spin-ccw";
            return (
              <Reveal key={c.title} delay={i * 80} from="up">
                <button
                  type="button"
                  className="group flex w-full cursor-pointer items-center gap-4 rounded-[20px] bg-white p-5 text-left shadow-[0_10px_28px_rgba(7,28,73,0.08)] ring-1 ring-navy/8 transition-shadow hover:shadow-[0_14px_32px_rgba(7,28,73,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40"
                  style={{ "--node-color": c.color } as CSSProperties}
                  onClick={() => manualSelect(i)}
                >
                  <span className="cog-node-mobile flex h-[54px] w-[54px] shrink-0 items-center justify-center group-hover:scale-[1.09]">
                    <CogwheelIcon
                      size={54}
                      color={c.color}
                      highlight={c.highlight}
                      deep={c.deep}
                      spinClass={spinClass}
                    >
                      <Icon className="h-[13.5px] w-[13.5px]" aria-hidden="true" />
                    </CogwheelIcon>
                  </span>
                  <span className="min-w-0 block">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-[17px] font-bold text-navy">{c.title}</span>
                      <span className="rounded-full bg-navy/5 px-2 py-0.5 text-[11px] font-semibold text-navy/70">
                        {c.level}
                      </span>
                    </span>
                    <span className="mt-1.5 block text-[14px] leading-relaxed text-slate-text">{c.text}</span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
