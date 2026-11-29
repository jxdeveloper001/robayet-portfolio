"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Code2, Cpu, Megaphone, Sparkles, Terminal, Wifi } from "lucide-react";
import { CircuitBoard, CircuitCorner, Dots, EyebrowPill, Gear, GearCluster, Reveal, TraceStrip } from "./decor";

/** V16 — the Experience section is gone (user order), and Skills is
 *  rebuilt as the hexagon infographic he sent ("Infographic Slide"),
 *  recreated in code, never pasted. Six nodes in a squashed pointy-top
 *  hexagon around a centre panel, on white — our content (the same six
 *  CARDS: title, text, level) and our colours (each node's own deep-blue
 *  card colour; the image's black circles are NOT used).
 *  Mechanism, added properly: thin spoke traces from the centre to each
 *  node, the hexagon edges draw themselves in on scroll, a small cyan
 *  dot orbits the hexagon forever, and faint circuit-corner artwork sits
 *  in the section corners (desktop only, low opacity, never over the
 *  content). Nothing moves: the section stays where it was, the heading
 *  stays on top, and no layout overlaps another — the diagram, the
 *  centre panel and the labels are all measured to clear each other.
 *  Centre panel: the active skill's icon + title + level + text. Hover
 *  (or tap) a node to switch it — the panel swaps with a soft fade.
 *  Hover: the node grows (scale-125), gets a white ring + deep shadow,
 *  and its label title takes the node's colour; the active node keeps a
 *  cyan ring so the centre panel's skill is always visible. On phones
 *  the hexagon becomes a stacked list (same content: circle + title +
 *  level + text) — the diagram is desktop-only.
 *  The V10 highlight grid and the navy band are gone.
 *  V19 — the orbiting dot now DRIVES the centre panel: it travels
 *  the hexagon on a rAF loop (14s, same pace as the old SMIL orbit)
 *  and the panel auto-shows whichever skill the dot is nearest, so
 *  the details follow the dot around. Hover / tap still switches
 *  manually and pauses the auto-advance for 6s so the chosen skill
 *  can be read; then the dot takes over again. And the background
 *  gained a bit more mechanism — a slow gear cluster top-right and
 *  a panning circuit board bottom-left, very faint, behind the
 *  content. Reduced motion / phones: no orbit, manual only.
 *  V20 — MORE mechanism background, more VARIED types, all still
 *  faint and behind the content (never over the text or nodes):
 *  a single counter-rotating gear mid-left, a cyan dot grid
 *  mid-right, a small gear mid-right lower down, and a trace strip
 *  centred below the diagram. Different elements from the hero —
 *  light, subtle bits, not the same-to-same. */

const CARDS = [
  {
    icon: Terminal,
    title: "Python",
    text: "My first programming language — the basics, used in club work.",
    level: "Basic",
    color: "#1D4ED8",
  },
  {
    icon: Code2,
    title: "HTML",
    text: "The web's building blocks — the basics, used for this site.",
    level: "Basic",
    color: "#0369A1",
  },
  {
    icon: Cpu,
    title: "Arduino",
    text: "Development exposure through club robots and competitions.",
    level: "Exposure",
    color: "#0E7490",
  },
  {
    icon: Wifi,
    title: "ESP32",
    text: "Development exposure through club robots and competitions.",
    level: "Exposure",
    color: "#1E40AF",
  },
  {
    icon: Sparkles,
    title: "Prompt Engineering",
    text: "User-provided experience — no proficiency claimed.",
    level: "Experience",
    color: "#0284C7",
  },
  {
    icon: Megaphone,
    title: "Media & Organization",
    text: "Event organization, social media, and promotional content.",
    level: "Experience",
    color: "#155E75",
  },
] as const;

/* Hexagon vertices in a 1000x760 viewBox, centre (500, 380). `pos` is the
   node's position as literal Tailwind classes (left/top %), `label` picks
   which side its title + level sit on. */
const VERTICES = [
  { x: 500, y: 180, pos: "left-1/2 top-[23.7%]", label: "top" },
  { x: 760, y: 280, pos: "left-[76%] top-[36.8%]", label: "right" },
  { x: 760, y: 480, pos: "left-[76%] top-[63.2%]", label: "right" },
  { x: 500, y: 580, pos: "left-1/2 top-[76.3%]", label: "bottom" },
  { x: 240, y: 480, pos: "left-[24%] top-[63.2%]", label: "left" },
  { x: 240, y: 280, pos: "left-[24%] top-[36.8%]", label: "left" },
] as const;

const LABEL_CLS: Record<string, string> = {
  top: "absolute bottom-full left-1/2 mb-3 w-[200px] -translate-x-1/2 text-center",
  bottom: "absolute top-full left-1/2 mt-3 w-[200px] -translate-x-1/2 text-center",
  left: "absolute right-full top-1/2 mr-4 w-[160px] -translate-y-1/2 text-right",
  right: "absolute left-full top-1/2 ml-4 w-[160px] -translate-y-1/2 text-left",
};

const HEX_POINTS = "500,180 760,280 760,480 500,580 240,480 240,280";
const ORBIT_D = `M${HEX_POINTS.split(" ").join(" L")} Z`;

export default function Skills() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const diagramRef = useRef<HTMLDivElement>(null);
  // V19 — the orbiting dot drives the centre panel (see the header
  // comment). Refs for the orbit path + dot, the last vertex the dot
  // was nearest, and the time until which a manual pick wins.
  const orbitPathRef = useRef<SVGPathElement>(null);
  const orbitDotRef = useRef<SVGCircleElement>(null);
  const lastOrbitIdx = useRef(0);
  const manualUntilRef = useRef(0);
  const manualSelect = (i: number) => {
    manualUntilRef.current = performance.now() + 6000;
    setActive(i);
  };

  // Draw the hexagon edges + spokes when the diagram scrolls into view.
  // Reduced motion: everything renders in its final state.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const el = diagramRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // V19 — orbit loop: the dot travels the hexagon (14s, same pace as
  // the old SMIL orbit) and the centre panel auto-shows whichever
  // node it is nearest. Starts when the diagram scrolls into view.
  // The dot's position is written straight to the DOM (no React
  // re-render per frame); only a vertex change sets state. A manual
  // pick pauses the auto-advance for 6s (manualUntilRef).
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const path = orbitPathRef.current;
    const dot = orbitDotRef.current;
    if (!path || !dot) return;
    const total = path.getTotalLength();
    const ORBIT_MS = 14000;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = ((now - start) % ORBIT_MS) / ORBIT_MS;
      const pt = path.getPointAtLength(t * total);
      dot.setAttribute("cx", pt.x.toFixed(1));
      dot.setAttribute("cy", pt.y.toFixed(1));
      let best = 0;
      let bestD = Infinity;
      VERTICES.forEach((v, i) => {
        const d = (v.x - pt.x) ** 2 + (v.y - pt.y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      if (best !== lastOrbitIdx.current) {
        lastOrbitIdx.current = best;
        if (now > manualUntilRef.current) setActive(best);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const activeCard = CARDS[active];
  const ActiveIcon = activeCard.icon;

  return (
    <section id="skills" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      {/* mechanism corners — faint, desktop only, in empty space */}
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 hidden opacity-[0.08] lg:block">
        <CircuitCorner className="h-[180px] w-[180px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 hidden opacity-[0.08] lg:block">
        <CircuitCorner flip className="h-[180px] w-[180px]" />
      </div>
      {/* V19 — mechanism background: a slow gear cluster top-right and
          a panning circuit board bottom-left, very faint, desktop only,
          behind the content (the corners above stay). */}
      <div aria-hidden="true" className="pointer-events-none absolute top-2 right-2 hidden opacity-[0.06] lg:block">
        <GearCluster className="h-[260px] w-[260px]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 hidden opacity-[0.05] lg:block">
        <CircuitBoard className="h-[280px] w-[280px]" />
      </div>
      {/* V20 — more mechanism background, varied types, very faint,
          desktop only, behind the content: a single counter-rotating
          gear mid-left, a cyan dot grid mid-right, a small gear
          mid-right lower down, and a trace strip centred below the
          diagram. All sit in empty margin space — never over the
          heading, the hexagon, its labels, or the centre panel. */}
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
            <EyebrowPill tone="cyan">What I Do</EyebrowPill>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl">
              Skills that power <span className="text-royal">my robots.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-slate-text">
              What I work with today — stated plainly, with no percentage bars or
              invented proficiency scores.
            </p>
          </div>
        </Reveal>

        {/* hexagon diagram — desktop only */}
        <div ref={diagramRef} className="relative mx-auto mt-14 hidden max-w-[860px] lg:block">
          <div className="relative aspect-[1000/760] w-full">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 760" fill="none" aria-hidden="true">
              {/* spokes: centre to each node */}
              {VERTICES.map((v) => (
                <line
                  key={`spoke-${v.x}-${v.y}`}
                  x1="500"
                  y1="380"
                  x2={v.x}
                  y2={v.y}
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  style={{ opacity: inView ? 1 : 0, transition: "opacity 0.8s ease 0.5s" }}
                />
              ))}
              {/* hexagon edges — draw in on scroll */}
              <polygon
                points={HEX_POINTS}
                pathLength={100}
                className={inView ? "hex-edge hex-edge-draw" : "hex-edge"}
                stroke="#94A3B8"
                strokeWidth="2"
                fill="none"
              />
              {/* orbiting dot on the hexagon path — V19: driven by a
                  rAF loop (not SMIL) so the centre panel can follow
                  whichever node the dot is nearest. The invisible
                  path is what getPointAtLength() measures along. */}
              <path ref={orbitPathRef} d={ORBIT_D} fill="none" />
              <circle ref={orbitDotRef} r="7" fill="#16BCEB" stroke="#fff" strokeWidth="2" className="orbit-dot" cx="500" cy="180" />
            </svg>

            {/* centre panel — the active skill's detail */}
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

            {/* the six nodes — NOTE: deliberately NOT wrapped in <Reveal>.
                GSAP writes an inline `transform` that replaces Tailwind's
                translate, so a Reveal here leaves the node 36px too low
                (measured: wrapper transform matrix(1,0,0,1,-36,0) after
                settling — the -50% Y translate is lost while X survives).
                Instead the outer div only positions (never animated) and
                the inner div pops in with a plain CSS keyframe driven by
                the same inView flag as the hexagon edges. */}
            {CARDS.map((c, i) => {
              const Icon = c.icon;
              const v = VERTICES[i];
              return (
                <div
                  key={c.title}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 ${v.pos}`}
                >
                  <div
                    className={inView ? "skill-node-pop" : "opacity-0"}
                    style={{ animationDelay: `${i * 110}ms` }}
                  >
                  <div
                    className="group relative cursor-pointer"
                    style={{ "--node-color": c.color } as CSSProperties}
                    onMouseEnter={() => manualSelect(i)}
                    onClick={() => manualSelect(i)}
                  >
                    <div className={`absolute ${LABEL_CLS[v.label]}`}>
                      <p
                        className={`font-display text-[15px] leading-tight font-bold transition-colors duration-300 group-hover:text-[var(--node-color)] ${
                          active === i ? "text-[var(--node-color)]" : "text-navy"
                        }`}
                      >
                        {c.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] font-medium text-slate-text/80">{c.level}</p>
                    </div>
                    <span
                      className={`flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[var(--node-color)] text-white shadow-[0_10px_24px_rgba(7,28,73,0.25)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:shadow-[0_18px_36px_rgba(7,28,73,0.35)] group-hover:ring-4 group-hover:ring-white ${
                        active === i ? "ring-4 ring-cyan-bright/70" : ""
                      }`}
                    >
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                  </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* stacked list — phones and tablets */}
        <div className="mt-12 grid gap-4 lg:hidden">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 80} from="up">
                <div
                  className="group flex cursor-pointer gap-4 rounded-[20px] bg-white p-5 shadow-[0_10px_28px_rgba(7,28,73,0.08)] ring-1 ring-navy/8"
                  style={{ "--node-color": c.color } as CSSProperties}
                  onClick={() => manualSelect(i)}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--node-color)] text-white transition-transform duration-500 group-hover:scale-110 ${
                      active === i ? "ring-4 ring-cyan-bright/60" : ""
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-[17px] font-bold text-navy">{c.title}</h3>
                      <span className="rounded-full bg-navy/5 px-2 py-0.5 text-[11px] font-semibold text-navy/70">
                        {c.level}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-slate-text">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
