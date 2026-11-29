"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Code2, Cpu, Megaphone, Sparkles, Terminal, Wifi } from "lucide-react";
import {
  BotDoodle,
  CircuitBoard,
  EyebrowPill,
  GearCluster,
  Parallax,
  Reveal,
  Sparkle,
} from "./decor";

/** V10 — Vengeance UI's Highlight Grid mechanism, fused into the skill
 *  cards: one solid colour block glides behind whichever card the cursor
 *  is over, morphing its position and size (250ms ease), parked on the
 *  first card on mount. Each card has its own deep-blue accent so white
 *  text always reads. Cards keep their honest descriptions + levels. */

/** What I Do — Creatiwise "What we do": a dark band (navy, our color)
 *  with a 3×2 grid of skill cards. Six cards, one line each, honest
 *  level labels — no percentage bars, no invented scores. */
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

export default function Skills() {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<Map<number, HTMLElement>>(new Map());

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const moveTo = useCallback((gi: number) => {
    const grid = gridRef.current;
    const highlight = highlightRef.current;
    const el = cellRefs.current.get(gi);
    if (!grid || !highlight || !el) return;
    const rect = el.getBoundingClientRect();
    const crect = grid.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    highlight.style.opacity = "1";
    highlight.style.transform = `translate(${rect.left - crect.left}px, ${rect.top - crect.top}px)`;
    highlight.style.width = `${rect.width}px`;
    highlight.style.height = `${rect.height}px`;
    highlight.style.backgroundColor = CARDS[gi].color;
  }, []);

  // Park the highlight on the first card, keep it aligned on resize.
  useEffect(() => {
    if (reduced) return;
    let rafId: number;
    const update = () => {
      const h = highlightRef.current;
      if (h) h.style.transitionDuration = "0s";
      moveTo(active);
      rafId = requestAnimationFrame(() => {
        if (highlightRef.current) highlightRef.current.style.transitionDuration = "250ms";
      });
    };
    rafId = requestAnimationFrame(update);
    let resizeRaf: number;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => moveTo(active));
    };
    const grid = gridRef.current;
    const ro = grid ? new ResizeObserver(onResize) : null;
    if (grid && ro) ro.observe(grid);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro?.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [reduced, active, moveTo]);

  return (
    <section id="skills" className="scroll-mt-20 bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* navy band — the reference's black "What we do" block */}
        <div className="relative overflow-hidden rounded-[32px] bg-navy px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-20">
          {/* mechanism artwork, drawn in code, inside the band */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.14]">
            <CircuitBoard className="h-full w-full" />
          </div>
          <Parallax speed={-0.05} className="pointer-events-none absolute -top-16 -right-16 hidden w-[280px] opacity-30 lg:block">
            <GearCluster className="h-auto w-full" />
          </Parallax>
          <BotDoodle className="pointer-events-none absolute bottom-8 left-8 hidden h-16 w-16 opacity-40 lg:block" />
          <Sparkle float tone="white" className="absolute top-10 right-[38%] hidden h-5 w-5 lg:block" />

          <div className="relative">
            <Reveal>
              <EyebrowPill tone="cyan">What I Do</EyebrowPill>
              <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl">
                Skills that power <span className="text-cyan-bright">my robots.</span>
              </h2>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/70">
                What I work with today — stated plainly, with no percentage bars or
                invented proficiency scores.
              </p>
            </Reveal>

            <div ref={gridRef} className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* gliding highlight — Vengeance UI Highlight Grid */}
              {!reduced && (
                <div
                  ref={highlightRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 z-0 rounded-[22px] opacity-0"
                  style={{
                    transitionProperty: "transform, width, height, background-color, opacity",
                    transitionDuration: "250ms",
                    transitionTimingFunction: "ease",
                  }}
                />
              )}
              {CARDS.map((c, i) => {
                const Icon = c.icon;
                const isActive = !reduced && active === i;
                return (
                  <Reveal key={c.title} delay={i * 90} from="up" className="relative z-10 h-full">
                    <div
                      ref={(el) => {
                        if (el) cellRefs.current.set(i, el);
                        else cellRefs.current.delete(i);
                      }}
                      onMouseEnter={() => {
                        setActive(i);
                        moveTo(i);
                      }}
                      className={`group flex h-full flex-col rounded-[22px] border p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 ${
                        isActive
                          ? "border-transparent bg-transparent"
                          : reduced
                            ? "border-white/12 bg-white/5 hover:border-cyan-bright/50 hover:bg-white/10"
                            : "border-white/12 bg-transparent hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${isActive ? "bg-white/15" : "bg-royal group-hover:bg-cyan-bright"}`}>
                          <Icon className={`h-5 w-5 transition-colors ${isActive ? "text-white" : "text-white group-hover:text-navy"}`} aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-white/20 bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-white/85">
                          {c.level}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-[19px] font-bold">{c.title}</h3>
                      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-white/65">{c.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
