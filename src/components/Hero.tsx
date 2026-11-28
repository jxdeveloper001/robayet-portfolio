"use client";

import { useCallback, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Bot, GraduationCap, Mail, MapPin, Trophy, Users } from "lucide-react";
import HeroSlideshow from "./HeroSlideshow";
import { Blob, CoordLabel, CurvedLoop, DecorImg, Dots, EyebrowPill, Parallax, Reveal } from "./decor";
import { SITE } from "@/data/site";

/** Floating fact cards around the hero slideshow — every fact is from the CV. */
const FLOAT_CARDS = [
  {
    icon: Bot,
    title: "Fire Fighting Bot",
    sub: "Team GCCRC · BUET Robo Carnival",
    pos: "lg:-top-5 lg:-left-24",
    depth: 14,
    anim: "anim-float",
    delay: "0s",
  },
  {
    icon: Trophy,
    title: "Top 20 · Robo Soccer",
    sub: "NRC 2026 · IUBAT",
    pos: "lg:top-[38%] lg:-right-10",
    depth: 22,
    anim: "anim-float-soft",
    delay: "0.8s",
  },
  {
    icon: Users,
    title: "Organizing Secretary",
    sub: "GCCRC · Current",
    pos: "lg:bottom-[9%] lg:-left-16",
    depth: 10,
    anim: "anim-float",
    delay: "1.6s",
  },
  {
    icon: GraduationCap,
    title: "SSC GPA 4.50 / 5.00",
    sub: "Bhawal Mirzapur Public School",
    pos: "lg:top-[64%] lg:-right-8",
    depth: 18,
    anim: "anim-float-soft",
    delay: "2.2s",
  },
] as const;

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const raf = useRef(0);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (raf.current) return;
    // Capture synchronously: React nulls currentTarget after the handler returns,
    // so the rAF callback must not read it from the event.
    const target = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const r = target.getBoundingClientRect();
      setMouse({
        x: (clientX - r.left) / r.width - 0.5,
        y: (clientY - r.top) / r.height - 0.5,
      });
    });
  }, []);

  return (
    <section
      id="home"
      onMouseMove={onMouseMove}
      className="relative overflow-hidden bg-white pt-[72px]"
    >
      {/* faint circuit-board texture drifting across the hero background */}
      <DecorImg
        src="/decor/circuit-board.jpg"
        width={1472}
        height={1472}
        motion="anim-pan"
        className="absolute -top-40 -right-40 w-[560px] opacity-[0.16] lg:w-[720px]"
      />
      <DecorImg
        src="/decor/blue-geometry.jpg"
        width={2048}
        height={1448}
        motion="anim-drift"
        className="absolute -bottom-24 -left-32 w-[420px] opacity-25 lg:w-[560px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 pt-14 pb-10 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-8 lg:pt-20 lg:pb-16">
        {/* Left — copy */}
        <div>
          <Reveal>
            <EyebrowPill>
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-cyan-bright node-pulse" aria-hidden="true" />
              Robotics • Technology • Innovation
            </EyebrowPill>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 font-display text-[46px] leading-[1.02] font-bold tracking-tight text-navy sm:text-6xl lg:text-[68px]">
              Exploring Technology.
              <br />
              Building{" "}
              <span className="relative whitespace-nowrap text-royal">
                Possibilities.
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-1.5 left-0 h-[6px] rounded-full bg-cyan-bright/80"
                />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-slate-text">
              I&apos;m Md. Robayet Hossain, a student passionate about robotics, technology, and
              computer science. I enjoy exploring innovative ideas, participating in robotics
              competitions, and contributing to technology-driven communities.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="group inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(7,59,189,0.35)] transition-all hover:-translate-y-0.5 hover:bg-navy hover:shadow-[0_16px_32px_rgba(7,28,73,0.4)]"
              >
                Explore My Journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-royal hover:text-royal hover:shadow-[0_12px_28px_rgba(7,28,73,0.12)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get In Touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="flex items-center gap-2.5 text-[13px] font-medium text-navy">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-bright opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-bright" />
                </span>
                Currently Exploring Robotics &amp; Technology
              </p>
              <p className="flex items-center gap-1.5 text-[13px] text-slate-text">
                <MapPin className="h-4 w-4 text-royal" aria-hidden="true" />
                {SITE.institution}
              </p>
            </div>
          </Reveal>

          <CoordLabel text="SYS.ROBOTICS // 23.87°N 90.41°E" className="mt-10 block" />
        </div>

        {/* Right — slideshow + floating cards (video style) */}
        <Reveal delay={200} from="scale" className="relative mx-auto w-full max-w-[520px]">
          <div className="relative">
            {/* soft pastel blob behind the frame */}
            <Blob className="absolute -top-8 -right-10 h-64 w-64 opacity-80" />
            <Blob className="absolute -bottom-10 -left-12 h-56 w-56 bg-[#EAF3FF] opacity-90" />
            {/* dotted grids */}
            <Dots className="absolute -top-6 -left-8 h-24 w-32" />
            <Dots tone="royal" className="absolute -right-4 -bottom-8 h-20 w-28 opacity-70" />

            {/* circuit-ring artwork: floats + glows above the frame */}
            <Parallax speed={-0.08} className="absolute -top-14 right-2 z-20 w-28 sm:w-36">
              <DecorImg src="/decor/circuit-ring.jpg" width={736} height={736} motion="anim-sway anim-glow" />
            </Parallax>

            <HeroSlideshow />

            {/* curved hand-drawn connector line */}
            <CurvedLoop className="absolute -bottom-16 -left-16 hidden w-44 opacity-80 lg:block" />

            {/* floating fact cards */}
            <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-0 lg:block">
              {FLOAT_CARDS.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.title}
                    className={`lg:absolute lg:w-60 ${c.pos}`}
                    style={
                      {
                        "--mx": `${(-mouse.x * c.depth).toFixed(1)}px`,
                        "--my": `${(-mouse.y * c.depth).toFixed(1)}px`,
                        transform: "translate(var(--mx), var(--my))",
                        transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
                      } as CSSProperties
                    }
                  >
                    <div
                      className={`card-float-sm flex items-start gap-3 rounded-2xl border border-navy/5 bg-white/95 p-3.5 backdrop-blur-sm ${c.anim}`}
                      style={{ animationDelay: c.delay }}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lightcyan">
                        <Icon className="h-5 w-5 text-royal" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13.5px] font-bold text-navy">{c.title}</span>
                        <span className="mt-0.5 block text-[12px] leading-snug text-slate-text">{c.sub}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto hidden max-w-7xl justify-center pt-4 pb-9 sm:flex">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-slate-text uppercase transition-colors hover:text-royal"
        >
          Scroll
          <span className="flex h-9 w-[22px] justify-center rounded-full border border-navy/25 pt-1.5">
            <span className="scroll-dot h-2 w-[3px] rounded-full bg-royal" />
          </span>
        </a>
      </div>
    </section>
  );
}
