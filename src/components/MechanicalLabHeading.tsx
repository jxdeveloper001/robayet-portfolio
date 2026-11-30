"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Builds a clean flat-topped mechanical gear SVG path. */
function gearPath(cx: number, cy: number, outerR: number, innerR: number, teeth: number): string {
  const step = 360 / teeth;
  const pts: string[] = [];
  const rad = (d: number) => (d * Math.PI) / 180;
  const pt = (r: number, d: number) => `${(cx + r * Math.cos(rad(d))).toFixed(2)} ${(cy + r * Math.sin(rad(d))).toFixed(2)}`;

  for (let i = 0; i < teeth; i++) {
    const c = i * step - 90;
    const g0 = c - step * 0.5;
    const rL = c - step * 0.34;
    const tL = c - step * 0.21;
    const tR = c + step * 0.21;
    const rR = c + step * 0.34;
    const g1 = c + step * 0.5;

    pts.push(i === 0 ? `M ${pt(innerR, g0)}` : `L ${pt(innerR, g0)}`);
    pts.push(`A ${innerR} ${innerR} 0 0 1 ${pt(innerR, rL)}`);
    pts.push(`L ${pt(outerR, tL)}`);
    pts.push(`A ${outerR} ${outerR} 0 0 1 ${pt(outerR, tR)}`);
    pts.push(`L ${pt(innerR, rR)}`);
    pts.push(`A ${innerR} ${innerR} 0 0 1 ${pt(innerR, g1)}`);
  }
  pts.push("Z");
  return pts.join(" ");
}

function Screw({
  cx,
  cy,
  r,
  angle = -35,
  tone = "silver",
}: {
  cx: number;
  cy: number;
  r: number;
  angle?: number;
  tone?: "silver" | "blue";
}) {
  const fill = tone === "blue" ? "#073BBD" : "#E2E8F0";
  const stroke = tone === "blue" ? "#071C49" : "#334155";
  const slotColor = tone === "blue" ? "#FFFFFF" : "#071C49";
  const slotLen = r * 0.65;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.2" />
      <line
        x1={cx - slotLen}
        y1={cy}
        x2={cx + slotLen}
        y2={cy}
        stroke={slotColor}
        strokeWidth={Math.max(1.1, r * 0.28)}
        strokeLinecap="round"
        transform={`rotate(${angle} ${cx} ${cy})`}
      />
    </g>
  );
}

function CornerTicks({
  x1,
  y1,
  x2,
  y2,
  size = 11,
  color = "#073BBD",
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  size?: number;
  color?: string;
}) {
  return (
    <g stroke={color} strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" fill="none">
      <path d={`M ${x1} ${y1 + size} V ${y1} H ${x1 + size}`} />
      <path d={`M ${x2 - size} ${y2} H ${x2} V ${y2 - size}`} />
    </g>
  );
}

/**
 * Custom mechanical SVG typography arranged into two lines:
 * Line 1: EXPLORE (horizontally centered, metallic silver & blue accent)
 * Line 2: MY LAB (shifted slightly right beneath EXPLORE, inverted blue & metallic silver)
 */
export default function MechanicalLabHeading() {
  const uid = useId().replace(/:/g, "");
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  const paused = !inView || tabHidden || reducedMotion;

  return (
    <div
      ref={rootRef}
      className={`mech-heading mx-auto mt-2 w-full max-w-[360px] sm:max-w-[580px] lg:max-w-[760px] xl:max-w-[810px] ${
        paused ? "mech-heading-paused" : ""
      }`}
    >
      <h1 aria-label="Explore My Lab" className="m-0">
        <span className="sr-only">Explore My Lab</span>
        <svg
          viewBox="0 0 936 288"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full overflow-visible select-none"
        >
          <defs>
            {/* Line 1 Gradients: Silver primary + Blue mechanical accents */}
            <linearGradient id={`${uid}-silver`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="38%" stopColor="#E2E8F0" />
              <stop offset="76%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            <linearGradient id={`${uid}-silver-bright`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            <linearGradient id={`${uid}-steel`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="48%" stopColor="#071C49" />
              <stop offset="100%" stopColor="#04102E" />
            </linearGradient>

            <linearGradient id={`${uid}-blue`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="48%" stopColor="#073BBD" />
              <stop offset="100%" stopColor="#071C49" />
            </linearGradient>

            {/* Line 2 Inverted Gradients: Metallic Blue primary + Brushed Silver accents */}
            <linearGradient id={`${uid}-rev-blue`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="35%" stopColor="#1D4ED8" />
              <stop offset="75%" stopColor="#073BBD" />
              <stop offset="100%" stopColor="#071C49" />
            </linearGradient>

            <linearGradient id={`${uid}-rev-blue-bright`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="45%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#073BBD" />
            </linearGradient>

            <linearGradient id={`${uid}-rev-silver`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#E2E8F0" />
              <stop offset="78%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>

            <linearGradient id={`${uid}-rev-silver-satin`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="52%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>

          {/* ==========================================================
              LINE 1 (SLIGHTLY LEFT OF CENTER): E X P L O R E
              Spans x=12..674 shifted +18 -> x=30..692 (center 361 vs 390)
              ========================================================== */}
          <g transform="translate(18 0)">
            {/* 1. E — Robotic actuator jaw & circuit spine */}
            <g className="mech-letter" style={{ animationDelay: "0ms" }}>
              <CornerTicks x1={12} y1={13} x2={97} y2={139} size={10} />
              <rect x="20" y="21" width="22" height="114" rx="2.5" fill="#071C49" fillOpacity="0.12" />
              <rect x="18" y="19" width="22" height="114" rx="2.5" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.7" />
              <path d="M 24 42 V 62 L 29 67 M 34 45 V 58 M 24 110 V 90 L 29 85 M 34 107 V 94" stroke="#073BBD" strokeWidth="1.15" strokeLinecap="round" />
              <circle cx="24" cy="42" r="1.4" fill="#16BCEB" />
              <circle cx="34" cy="58" r="1.4" fill="#073BBD" />
              <circle cx="24" cy="110" r="1.4" fill="#16BCEB" />
              <path d="M 38 20 H 92 L 85 38 H 38 Z" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 46 27 H 78" stroke="#073BBD" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.55" />
              <path d="M 38 114 H 85 L 92 132 H 38 Z" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 46 125 H 78" stroke="#073BBD" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.55" />
              <rect x="38" y="71" width="38" height="10" rx="2" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.4" />
              <line x1="46" y1="76" x2="66" y2="76" stroke="#073BBD" strokeWidth="1.5" strokeLinecap="round" />
              <g className="mech-gear-cw" style={{ transformOrigin: "80px 76px" }}>
                <path d={gearPath(80, 76, 15.5, 11.8, 12)} fill={`url(#${uid}-blue)`} stroke="#071C49" strokeWidth="1.1" />
                <circle cx="80" cy="76" r="7" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1" />
              </g>
              <Screw cx={29} cy={29} r={4.8} angle={-35} />
              <Screw cx={29} cy={76} r={4.4} angle={45} tone="blue" />
              <Screw cx={29} cy={123} r={4.8} angle={-25} />
              <Screw cx={80} cy={76} r={3.6} angle={25} />
            </g>

            {/* 2. X — Crossed mechanical struts + 4 tucked meshing gears */}
            <g className="mech-letter" style={{ animationDelay: "35ms" }}>
              <g className="mech-gear-ccw" style={{ transformOrigin: "149px 39px" }}>
                <path d={gearPath(149, 39, 12, 9, 10)} fill={`url(#${uid}-steel)`} stroke="#16BCEB" strokeOpacity="0.4" strokeWidth="0.8" />
              </g>
              <g className="mech-gear-ccw" style={{ transformOrigin: "149px 113px" }}>
                <path d={gearPath(149, 113, 12, 9, 10)} fill={`url(#${uid}-steel)`} stroke="#16BCEB" strokeOpacity="0.4" strokeWidth="0.8" />
              </g>
              <g className="mech-gear-cw" style={{ transformOrigin: "123px 76px" }}>
                <path d={gearPath(123, 76, 11, 8.2, 9)} fill={`url(#${uid}-blue)`} stroke="#071C49" strokeWidth="0.9" />
              </g>
              <g className="mech-gear-cw" style={{ transformOrigin: "175px 76px" }}>
                <path d={gearPath(175, 76, 11, 8.2, 9)} fill={`url(#${uid}-blue)`} stroke="#071C49" strokeWidth="0.9" />
              </g>
              <g transform="translate(149 76) rotate(-32)">
                <rect x="-9.5" y="-61" width="19" height="122" rx="9.5" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.65" />
                <path d="M -3 -38 V 38 M 3 -34 V 34" stroke="#073BBD" strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="10 4 4 4" />
                <Screw cx={0} cy={-51.5} r={4.5} angle={20} />
                <Screw cx={0} cy={51.5} r={4.5} angle={-50} />
              </g>
              <g transform="translate(149 76) rotate(32)">
                <rect x="-9.5" y="-61" width="19" height="122" rx="9.5" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.65" />
                <path d="M -3 -38 V 38 M 3 -34 V 34" stroke="#073BBD" strokeOpacity="0.55" strokeWidth="1.1" strokeDasharray="12 4 3 4" />
                <Screw cx={0} cy={-51.5} r={4.5} angle={-15} />
                <Screw cx={0} cy={51.5} r={4.5} angle={45} />
              </g>
              <Screw cx={149} cy={76} r={5.4} angle={35} tone="blue" />
            </g>

            {/* 3. P — Heavy structural pillar + flexible dual cable loop */}
            <g className="mech-letter" style={{ animationDelay: "70ms" }}>
              <CornerTicks x1={200} y1={13} x2={278} y2={139} size={10} />
              <path d="M 226 24 H 246 C 278 24 278 78 246 78 H 226" stroke="#071C49" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M 226 24 H 246 C 278 24 278 78 246 78 H 226" stroke={`url(#${uid}-silver-bright)`} strokeWidth="3.6" strokeLinecap="round" />
              <path d="M 226 35 H 244 C 266 35 266 67 244 67 H 226" stroke="#073BBD" strokeWidth="2.8" strokeLinecap="round" />
              <rect x="225" y="20" width="9" height="19" rx="2" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.3" />
              <rect x="225" y="63" width="9" height="19" rx="2" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.3" />
              <rect x="205" y="19" width="22" height="113" rx="2" fill={`url(#${uid}-steel)`} stroke="#071C49" strokeWidth="1.6" />
              <rect x="212" y="27" width="8" height="90" rx="1.5" fill={`url(#${uid}-silver)`} />
              <line x1="216" y1="32" x2="216" y2="112" stroke="#16BCEB" strokeOpacity="0.65" strokeWidth="1.2" />
              <rect x="200" y="125" width="32" height="8" rx="1.5" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.5" />
            </g>

            {/* 4. L — Articulated 3-segment robotic arm */}
            <g className="mech-letter" style={{ animationDelay: "105ms" }}>
              <path d="M 317 20 A 16 16 0 0 1 325 34" stroke="#16BCEB" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 356 105 A 15 15 0 0 1 364 120" stroke="#16BCEB" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="303" y="112" width="56" height="16" rx="8" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.6" />
              <path d="M 320 120 H 344" stroke="#073BBD" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.65" />
              <rect x="295" y="72" width="18" height="46" rx="4" fill={`url(#${uid}-steel)`} stroke="#071C49" strokeWidth="1.5" />
              <rect x="301" y="78" width="6" height="28" rx="1.5" fill="#16BCEB" fillOpacity="0.45" />
              <path d="M 297 30 L 311 30 L 312 72 L 296 72 Z" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.55" strokeLinejoin="round" />
              <circle cx="304" cy="30" r="10.5" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.6" />
              <Screw cx={304} cy={30} r={5} angle={-40} tone="blue" />
              <circle cx="304" cy="73" r="8" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.5" />
              <circle cx="304" cy="73" r="3.2" fill="#073BBD" />
              <circle cx="304" cy="119" r="13.5" fill={`url(#${uid}-steel)`} stroke="#071C49" strokeWidth="1.7" />
              <circle cx="304" cy="119" r="9" fill={`url(#${uid}-silver)`} stroke="#16BCEB" strokeWidth="1" />
              <Screw cx={304} cy={119} r={5.4} angle={30} tone="blue" />
              <Screw cx={351} cy={120} r={4.6} angle={-20} />
            </g>

            {/* 5. O — Heavy 16-tooth outer gear with concentric metallic bearing ring & hollow center */}
            <g className="mech-letter" style={{ animationDelay: "140ms" }}>
              <path
                d="M 432 30 A 46 46 0 1 0 432 122 A 46 46 0 1 0 432 30 Z M 432 50 A 26 26 0 1 1 432 102 A 26 26 0 1 1 432 50 Z"
                fill="#071C49"
                fillOpacity="0.08"
                fillRule="evenodd"
              />
              <g className="mech-gear-crawl" style={{ transformOrigin: "432px 76px" }}>
                <path
                  d={`${gearPath(432, 76, 56.5, 47.5, 16)} M 432 36 A 40 40 0 1 0 432 116 A 40 40 0 1 0 432 36 Z`}
                  fill={`url(#${uid}-steel)`}
                  fillRule="evenodd"
                  stroke="#071C49"
                  strokeWidth="1.4"
                />
                <circle cx="432" cy="76" r="45.5" fill="none" stroke="#16BCEB" strokeOpacity="0.45" strokeWidth="1.2" />
              </g>
              <path
                d="M 432 36 A 40 40 0 1 0 432 116 A 40 40 0 1 0 432 36 Z M 432 50 A 26 26 0 1 1 432 102 A 26 26 0 1 1 432 50 Z"
                fill={`url(#${uid}-silver-bright)`}
                fillRule="evenodd"
                stroke="#071C49"
                strokeWidth="1.6"
              />
              <circle cx="432" cy="76" r="33" fill="none" stroke="#073BBD" strokeOpacity="0.42" strokeWidth="1.6" />
              <circle cx="432" cy="76" r="26" fill="none" stroke="#071C49" strokeWidth="1.6" />
            </g>

            {/* 6. R — Structural pillar + spoked upper wheel + diagonal piston leg */}
            <g className="mech-letter" style={{ animationDelay: "175ms" }}>
              <CornerTicks x1={496} y1={13} x2={582} y2={139} size={10} />
              <g className="mech-gear-ccw-slow" style={{ transformOrigin: "546px 49px" }}>
                <path d={gearPath(546, 49, 29, 25.5, 18)} fill={`url(#${uid}-steel)`} />
                <circle cx="546" cy="49" r="23" fill="#FFFFFF" stroke="#073BBD" strokeWidth="2.4" />
                {[0, 45, 90, 135].map((deg) => (
                  <line
                    key={deg}
                    x1="546"
                    y1="26"
                    x2="546"
                    y2="72"
                    stroke="#071C49"
                    strokeWidth="1.7"
                    transform={`rotate(${deg} 546 49)`}
                  />
                ))}
              </g>
              <path d="M 541 53 L 551 48 L 579 128 L 569 132 Z" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.55" strokeLinejoin="round" />
              <line x1="549" y1="56" x2="573" y2="124" stroke="#073BBD" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="565" y="127" width="18" height="6" rx="1.5" fill={`url(#${uid}-steel)`} />
              <circle cx="546" cy="49" r="7.5" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.6" />
              <Screw cx={546} cy={49} r={4} angle={35} tone="blue" />
              <rect x="501" y="19" width="22" height="114" rx="2" fill={`url(#${uid}-steel)`} stroke="#071C49" strokeWidth="1.6" />
              <path d="M 503 108 L 519 92 M 503 118 L 519 102" stroke="#16BCEB" strokeWidth="1.6" strokeLinecap="round" />
              <rect x="506" y="25" width="4" height="58" rx="1" fill="#FFFFFF" fillOpacity="0.22" />
            </g>

            {/* 7. E — Matching symmetrical mechanical E closing EXPLORE */}
            <g className="mech-letter" style={{ animationDelay: "210ms" }}>
              <CornerTicks x1={590} y1={13} x2={674} y2={139} size={10} />
              <rect x="597" y="21" width="22" height="114" rx="2.5" fill="#071C49" fillOpacity="0.12" />
              <rect x="595" y="19" width="22" height="114" rx="2.5" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.7" />
              <path d="M 601 42 V 62 L 606 67 M 611 45 V 58 M 601 110 V 90 L 606 85" stroke="#073BBD" strokeWidth="1.15" strokeLinecap="round" />
              <circle cx="601" cy="42" r="1.4" fill="#16BCEB" />
              <circle cx="611" cy="58" r="1.4" fill="#073BBD" />
              <path d="M 615 20 H 669 L 662 38 H 615 Z" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 623 27 H 655" stroke="#073BBD" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.55" />
              <path d="M 615 114 H 662 L 669 132 H 615 Z" fill={`url(#${uid}-silver-bright)`} stroke="#071C49" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 623 125 H 655" stroke="#073BBD" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.55" />
              <rect x="615" y="71" width="38" height="10" rx="2" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1.4" />
              <line x1="623" y1="76" x2="643" y2="76" stroke="#073BBD" strokeWidth="1.5" strokeLinecap="round" />
              <g className="mech-gear-ccw" style={{ transformOrigin: "657px 76px" }}>
                <path d={gearPath(657, 76, 15.5, 11.8, 12)} fill={`url(#${uid}-blue)`} stroke="#071C49" strokeWidth="1.1" />
                <circle cx="657" cy="76" r="7" fill={`url(#${uid}-silver)`} stroke="#071C49" strokeWidth="1" />
              </g>
              <Screw cx={606} cy={29} r={4.8} angle={-35} />
              <Screw cx={606} cy={76} r={4.4} angle={45} tone="blue" />
              <Screw cx={606} cy={123} r={4.8} angle={-25} />
              <Screw cx={657} cy={76} r={3.6} angle={-20} />
            </g>
          </g>

          {/* ==========================================================
              LINE 2 (STARTS DIRECTLY UNDER "O" OF EXPLORE & INVERTED COLORS): M Y  L A B
              In Line 1 (+18), "O" spans x=393.5..506.5 (center 450).
              Spans x=711..1208 shifted (-303, +144) -> x=408..905 inside 936u viewBox.
              ========================================================== */}
          <g transform="translate(-303 144)">
            {/* 8. M — Metallic blue pedestal columns & V-truss + brushed silver vertex gears & baseplates */}
            <g className="mech-letter" style={{ animationDelay: "245ms" }}>
              {/* V-truss diagonal struts (blue primary) */}
              <path d="M 720 35 L 734 29 L 767 90 L 755 96 Z" fill={`url(#${uid}-rev-blue)`} stroke="#04102E" strokeWidth="1.55" strokeLinejoin="round" />
              <path d="M 792 29 L 806 35 L 771 96 L 759 90 Z" fill={`url(#${uid}-rev-blue)`} stroke="#04102E" strokeWidth="1.55" strokeLinejoin="round" />
              <line x1="731" y1="40" x2="756" y2="85" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
              <line x1="795" y1="40" x2="770" y2="85" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
              {/* Left & right metallic blue columns + bright silver footplates */}
              <rect x="716" y="20" width="18" height="106" rx="2" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.6" />
              <path d="M 722 46 V 94 L 728 100" stroke="#E2E8F0" strokeWidth="1.25" strokeLinecap="round" />
              <rect x="711" y="125" width="28" height="8" rx="1.5" fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.4" />
              <rect x="792" y="20" width="18" height="106" rx="2" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.6" />
              <path d="M 804 46 V 94 L 798 100" stroke="#E2E8F0" strokeWidth="1.25" strokeLinecap="round" />
              <rect x="787" y="125" width="28" height="8" rx="1.5" fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.4" />
              {/* Three inverted brushed metallic silver vertex cogwheels */}
              <g className="mech-gear-cw" style={{ transformOrigin: "725px 30px" }}>
                <path d={gearPath(725, 30, 12.5, 9.5, 10)} fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.2" />
              </g>
              <g className="mech-gear-ccw" style={{ transformOrigin: "801px 30px" }}>
                <path d={gearPath(801, 30, 12.5, 9.5, 10)} fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.2" />
              </g>
              <g className="mech-gear-cw" style={{ transformOrigin: "763px 94px" }}>
                <path d={gearPath(763, 94, 14.5, 11, 10)} fill={`url(#${uid}-rev-silver-satin)`} stroke="#334155" strokeWidth="1.2" />
              </g>
              <Screw cx={725} cy={30} r={4.2} angle={25} tone="blue" />
              <Screw cx={801} cy={30} r={4.2} angle={-25} tone="blue" />
              <Screw cx={763} cy={94} r={5} angle={35} tone="silver" />
              <Screw cx={725} cy={116} r={3.6} angle={15} tone="blue" />
              <Screw cx={801} cy={116} r={3.6} angle={-15} tone="blue" />
            </g>

            {/* 9. Y — Blue pivot eyelet V-arms + metallic silver helical screw stem */}
            <g className="mech-letter" style={{ animationDelay: "285ms" }}>
              {/* Metallic silver threaded machine screw stem */}
              <path d="M 856 78 H 872 L 864 134 Z" fill={`url(#${uid}-rev-silver-satin)`} stroke="#334155" strokeWidth="1.4" strokeLinejoin="round" />
              <path
                d="M 854 88 L 874 84 M 855.5 97 L 872.5 93 M 857 106 L 871 102 M 859 115 L 869 111.5 M 861 124 L 867 121.5"
                stroke="#073BBD"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M 855 89 L 873 85 M 856.5 98 L 871.5 94 M 858 107 L 870 103"
                stroke="#FFFFFF"
                strokeOpacity="0.8"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
              {/* Diverging metallic blue V struts */}
              <g transform="translate(864 74) rotate(-32)">
                <rect x="-7" y="-56" width="14" height="58" rx="7" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.6" />
                <line x1="0" y1="-40" x2="0" y2="-14" stroke="#E2E8F0" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
              </g>
              <g transform="translate(864 74) rotate(32)">
                <rect x="-7" y="-56" width="14" height="58" rx="7" fill={`url(#${uid}-rev-blue)`} stroke="#04102E" strokeWidth="1.6" />
                <line x1="0" y1="-40" x2="0" y2="-14" stroke="#E2E8F0" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
              </g>
              {/* Blue socket eyelets with silver inner bearing rings */}
              <circle cx="834" cy="27" r="9.5" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.6" />
              <circle cx="834" cy="27" r="4.2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
              <circle cx="894" cy="27" r="9.5" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.6" />
              <circle cx="894" cy="27" r="4.2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
              {/* Center silver collar + screw */}
              <circle cx="864" cy="74" r="9.5" fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.5" />
              <Screw cx={864} cy={74} r={5} angle={-35} tone="silver" />
            </g>

            {/* 10. L — Metallic blue gusseted steel angle bracket + silver gusset & rivets */}
            <g className="mech-letter" style={{ animationDelay: "325ms" }}>
              <CornerTicks x1={940} y1={13} x2={1016} y2={139} size={10} color="#64748B" />
              {/* Brushed silver diagonal gusset */}
              <path d="M 964 88 L 998 116 L 964 116 Z" fill={`url(#${uid}-rev-silver-satin)`} stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
              {/* Vertical & horizontal metallic blue steel angle channel */}
              <rect x="945" y="20" width="20" height="112" rx="2" fill={`url(#${uid}-rev-blue)`} stroke="#04102E" strokeWidth="1.65" />
              <rect x="941" y="19" width="28" height="6" rx="1.5" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.4" />
              <path d="M 945 114 H 1006 L 1013 132 H 945 Z" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.65" strokeLinejoin="round" />
              {/* Crisp metallic silver rivet array */}
              {[36, 56, 76, 96].map((ry) => (
                <circle key={ry} cx="955" cy={ry} r="2.7" fill="#E2E8F0" stroke="#334155" strokeWidth="1" />
              ))}
              {[962, 982, 1000].map((rx) => (
                <circle key={rx} cx={rx} cy="123" r="2.7" fill="#E2E8F0" stroke="#334155" strokeWidth="1" />
              ))}
              <circle cx="975" cy="107" r="2.5" fill="#073BBD" stroke="#FFFFFF" strokeWidth="0.9" />
            </g>

            {/* 11. A — Metallic blue lattice truss tower + brushed silver hex bolt crossbar */}
            <g className="mech-letter" style={{ animationDelay: "365ms" }}>
              {/* Inclined metallic blue truss chords */}
              <path d="M 1061 21 L 1072 21 L 1041 132 L 1029 132 Z" fill={`url(#${uid}-rev-blue)`} stroke="#04102E" strokeWidth="1.55" strokeLinejoin="round" />
              <path d="M 1070 21 L 1081 21 L 1113 132 L 1101 132 Z" fill={`url(#${uid}-rev-blue)`} stroke="#04102E" strokeWidth="1.55" strokeLinejoin="round" />
              {/* Silver lattice cross-bracing along both chords */}
              <path
                d="M 1059 38 L 1065 48 L 1051 56 L 1059 68 L 1043 78 L 1051 92 L 1036 104 L 1044 118 L 1032 128"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 1083 38 L 1077 48 L 1091 56 L 1083 68 L 1099 78 L 1091 92 L 1106 104 L 1098 118 L 1110 128"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Silver calibration medallion with blue (+) reticle */}
              <circle cx="1071" cy="60" r="8" fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.2" />
              <path d="M 1067 60 H 1075 M 1071 56 V 64" stroke="#073BBD" strokeWidth="1.8" strokeLinecap="round" />
              {/* Horizontal metallic blue shaft + silver hex head & nut */}
              <rect x="1040" y="83" width="62" height="10" rx="1.5" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.4" />
              <path
                d="M 1048 83 L 1046 93 M 1055 83 L 1053 93 M 1062 83 L 1060 93 M 1069 83 L 1067 93 M 1076 83 L 1074 93 M 1083 83 L 1081 93 M 1090 83 L 1088 93"
                stroke="#E2E8F0"
                strokeOpacity="0.8"
                strokeWidth="1.2"
              />
              <rect x="1032" y="79" width="10" height="18" rx="2" fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.2" />
              <rect x="1100" y="79" width="10" height="18" rx="2" fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.2" />
              {/* Apex metallic silver collar + screw */}
              <circle cx="1071" cy="28" r="8.5" fill={`url(#${uid}-rev-silver)`} stroke="#334155" strokeWidth="1.3" />
              <Screw cx={1071} cy={28} r={4.5} angle={0} tone="silver" />
            </g>

            {/* 12. B — Brushed silver PLC controller spine + metallic blue cable loops */}
            <g className="mech-letter" style={{ animationDelay: "405ms" }}>
              <CornerTicks x1={1122} y1={13} x2={1208} y2={139} size={10} color="#64748B" />
              {/* Upper blue metallic jumper cable bowl */}
              <path d="M 1152 24 H 1172 C 1204 24 1204 71 1172 71 H 1152" stroke="#04102E" strokeWidth="6" strokeLinecap="round" />
              <path d="M 1152 24 H 1172 C 1204 24 1204 71 1172 71 H 1152" stroke={`url(#${uid}-rev-blue-bright)`} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 1152 34 H 1170 C 1192 34 1192 61 1170 61 H 1152" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
              {/* Lower wider blue cable bowl */}
              <path d="M 1152 77 H 1175 C 1209 77 1209 127 1175 127 H 1152" stroke="#04102E" strokeWidth="6.4" strokeLinecap="round" />
              <path d="M 1152 77 H 1175 C 1209 77 1209 127 1175 127 H 1152" stroke={`url(#${uid}-rev-blue)`} strokeWidth="3.6" strokeLinecap="round" />
              <path d="M 1152 88 H 1173 C 1196 88 1196 116 1173 116 H 1152" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
              {/* Brushed metallic silver controller spine */}
              <path
                d="M 1126 19 H 1153 V 133 H 1126 V 84 L 1131 79 V 60 L 1126 55 Z"
                fill={`url(#${uid}-rev-silver)`}
                stroke="#334155"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
              {[62, 67, 72, 77].map((py) => (
                <line key={py} x1="1123" y1={py} x2="1129" y2={py} stroke="#073BBD" strokeWidth="1.6" strokeLinecap="round" />
              ))}
              {/* Blue vertical channel & terminal blocks */}
              <rect x="1135" y="27" width="7" height="96" rx="1.5" fill={`url(#${uid}-rev-blue)`} />
              <rect x="1149" y="21" width="7" height="17" rx="1.5" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.1" />
              <rect x="1149" y="59" width="7" height="22" rx="1.5" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.1" />
              <rect x="1149" y="112" width="7" height="17" rx="1.5" fill={`url(#${uid}-rev-blue-bright)`} stroke="#04102E" strokeWidth="1.1" />
              <circle cx="1138.5" cy="44" r="1.8" fill="#E2E8F0" />
              <circle cx="1138.5" cy="104" r="1.8" fill="#FFFFFF" />
            </g>
          </g>
        </svg>
      </h1>
    </div>
  );
}
