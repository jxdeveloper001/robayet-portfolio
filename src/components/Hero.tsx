"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Bot, Cpu, GraduationCap, Mail, MapPin, Trophy, Users, Zap } from "lucide-react";
import HeroSlideshow from "./HeroSlideshow";
import { Blob, CircuitBoard, CircuitRing, CoordLabel, CurvedLoop, DiagonalBars, Dots, EyebrowPill, Parallax, Reveal, StaggerWords } from "./decor";
import { SITE } from "@/data/site";

/** Floating fact cards orbiting the round photo — every fact is from the CV.
 *  On desktop they sit left/right of the circle (relab's orbiting shapes);
 *  on mobile they stack in a 2-col grid under it. */
const FLOAT_CARDS = [
  {
    icon: Bot,
    title: "Fire Fighting Bot",
    sub: "Team GCCRC · BUET Robo Carnival",
    pos: "lg:-top-1 lg:-left-72",
    depth: 14,
    anim: "anim-float",
    delay: "0s",
  },
  {
    icon: Trophy,
    title: "Top 20 · Robo Soccer",
    sub: "NRC 2026 · IUBAT",
    pos: "lg:top-[26%] lg:-right-72",
    depth: 22,
    anim: "anim-float-soft",
    delay: "0.8s",
  },
  {
    icon: Users,
    title: "Organizing Secretary",
    sub: "GCCRC · Current",
    pos: "lg:bottom-[20%] lg:-left-72",
    depth: 10,
    anim: "anim-float",
    delay: "1.6s",
  },
  {
    icon: GraduationCap,
    title: "SSC GPA 4.50 / 5.00",
    sub: "Bhawal Mirzapur Public School",
    pos: "lg:-bottom-2 lg:-right-72",
    depth: 18,
    anim: "anim-float-soft",
    delay: "2.2s",
  },
] as const;

/** Robot chips under the circle — relab's creator chips row, but Robayet's
 *  three robots. All three are his actual projects from the CV. Clicking a
 *  chip opens that project's detail dialog (Roman's morphing icon → detail). */
const ROBOT_CHIPS = [
  { id: "fire-fighting", icon: Bot, name: "Fire Fighting Robot", sub: "BUET Robo Carnival" },
  { id: "line-following", icon: Bot, name: "Line Following Robot", sub: "Team GCCRC" },
  { id: "robo-soccer", icon: Trophy, name: "Robo Soccer Robot", sub: "NRC 2026 · Top 20" },
] as const;

/** Rotating headline word (Careers video): the pill word rolls up and the
 *  pill colour changes with it — royal / cyan / navy, all on-palette. */
const ROTATE_WORDS = [
  { word: "Possibilities.", pill: "bg-royal text-white shadow-[0_14px_30px_rgba(7,59,189,0.35)]" },
  { word: "Robots.", pill: "bg-cyan-bright text-navy shadow-[0_14px_30px_rgba(22,188,235,0.4)]" },
  { word: "Ideas.", pill: "bg-navy text-white shadow-[0_14px_30px_rgba(7,28,73,0.4)]" },
] as const;

/** Small icon chips orbiting the circle (Alchemy hero): glowing marks that
 *  drift around the photo, like the icons flying out around the logo. */
const ORBIT_CHIPS = [
  { icon: Bot, pos: "-left-6 top-10 lg:-left-10", delay: "0s", anim: "anim-float-soft" },
  { icon: Cpu, pos: "-right-4 top-24 lg:-right-8", delay: "0.7s", anim: "anim-float" },
  { icon: Trophy, pos: "-left-8 bottom-24 lg:-left-12", delay: "1.4s", anim: "anim-float" },
  { icon: Zap, pos: "-right-2 bottom-8 lg:-right-6", delay: "2.1s", anim: "anim-float-soft" },
] as const;

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [wordIdx, setWordIdx] = useState(0);
  const raf = useRef(0);

  // Headline word rotator — pauses under reduced motion (static first word).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setWordIdx((i) => (i + 1) % ROTATE_WORDS.length), 2800);
    return () => window.clearInterval(id);
  }, []);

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
      className="relative overflow-hidden bg-white pt-[104px]"
    >
      {/* circuit-board artwork, drawn in code, drifting across the hero
          background — V4: kept light (halka), so the hero stays clean */}
      <CircuitBoard className="absolute -top-32 -right-40 w-[560px] opacity-[0.07] lg:w-[720px]" />
      <DiagonalBars className="absolute -bottom-24 -left-32 w-[420px] opacity-[0.15] lg:w-[560px]" />

      <div className="relative mx-auto max-w-7xl px-5 pt-12 pb-10 sm:px-8 lg:pt-16 lg:pb-14">
        {/* Centered headline block — relab hero structure */}
        <div className="text-center">
          <Reveal>
            <EyebrowPill>
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-cyan-bright node-pulse" aria-hidden="true" />
              Robotics • Technology • Innovation
            </EyebrowPill>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mx-auto mt-7 max-w-4xl font-display text-[46px] leading-[1.04] font-extrabold tracking-tight text-navy sm:text-6xl lg:text-[72px]">
              <StaggerWords text="Exploring Technology." base={0} />
              <br />
              <span className="stagger-word" style={{ "--sw-delay": "110ms" } as CSSProperties}>
                Building
              </span>{" "}
              <span
                key={wordIdx}
                className={`word-roll inline-block -rotate-[1.5deg] rounded-2xl px-4 py-1 whitespace-nowrap ${ROTATE_WORDS[wordIdx].pill}`}
              >
                {ROTATE_WORDS[wordIdx].word}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed text-slate-text">
              I&apos;m Md. Robayet Hossain, a student passionate about robotics, technology, and
              computer science. I enjoy exploring innovative ideas, participating in robotics
              competitions, and contributing to technology-driven communities.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#about"
                className="btn-press group inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(7,59,189,0.35)] transition-all hover:-translate-y-0.5 hover:bg-navy hover:shadow-[0_16px_32px_rgba(7,28,73,0.4)]"
              >
                Explore My Journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-royal hover:text-royal hover:shadow-[0_12px_28px_rgba(7,28,73,0.12)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get In Touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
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
        </div>

        {/* Round photo with orbiting fact cards */}
        <Reveal delay={200} from="scale" className="relative mx-auto mt-14 w-full max-w-[520px] lg:mt-16">
          <div className="relative">
            {/* soft pastel blobs behind the circle */}
            <Blob className="absolute -top-8 -right-10 h-64 w-64 opacity-80" />
            <Blob className="absolute -bottom-10 -left-12 h-56 w-56 bg-[#EAF3FF] opacity-90" />
            {/* dotted grids */}
            <Dots className="absolute -top-6 -left-8 h-24 w-32" />
            <Dots tone="royal" className="absolute -right-4 -bottom-8 h-20 w-28 opacity-70" />

            {/* circuit-ring artwork, drawn in code: floats + glows above the circle */}
            <Parallax speed={-0.08} className="absolute -top-14 right-2 z-20 w-28 sm:w-36">
              <div className="anim-sway">
                <CircuitRing className="h-auto w-full" />
              </div>
            </Parallax>

            <HeroSlideshow />

            {/* orbiting icon chips (Alchemy hero) — decorative, no pointer events */}
            {ORBIT_CHIPS.map((c) => {
              const Icon = c.icon;
              return (
                <span
                  key={c.icon.name}
                  aria-hidden="true"
                  className={`pointer-events-none absolute z-20 hidden h-11 w-11 items-center justify-center rounded-full border border-navy/8 bg-white shadow-[0_10px_24px_rgba(7,28,73,0.14)] lg:flex ${c.pos} ${c.anim}`}
                  style={{ animationDelay: c.delay }}
                >
                  <Icon className="h-5 w-5 text-royal" />
                </span>
              );
            })}

            {/* handwritten note (Roman video) — playful accent by the photo */}
            <span
              aria-hidden="true"
              className="absolute -bottom-3 left-2 z-30 hidden -rotate-[6deg] font-hand text-[26px] font-semibold text-royal lg:block"
            >
              this is me :)
            </span>

            {/* curved hand-drawn connector line */}
            <CurvedLoop className="absolute -bottom-16 -left-16 hidden w-44 opacity-80 lg:block" />

            {/* floating fact cards */}
            <div className="mt-8 grid grid-cols-2 gap-3 lg:mt-0 lg:block">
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
                      className={`group card-float-sm flex items-start gap-3 rounded-2xl border border-navy/5 bg-white/95 p-3.5 backdrop-blur-sm ${c.anim}`}
                      style={{ animationDelay: c.delay }}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lightcyan transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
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

        {/* Robot chips — relab's creator chips row. Clicking one opens that
            project's detail dialog (Roman's morphing icon → detail). */}
        <Reveal delay={300}>
          <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-3 lg:mt-16">
            {ROBOT_CHIPS.map((r) => {
              const Icon = r.icon;
              return (
                <li key={r.name}>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent("open-project", { detail: r.id }))}
                    className="group btn-press flex items-center gap-3 rounded-full border border-navy/10 bg-white py-2 pr-5 pl-2 text-left shadow-[0_8px_24px_rgba(7,28,73,0.07)] transition-all hover:-translate-y-0.5 hover:border-royal/40 hover:shadow-[0_14px_30px_rgba(7,28,73,0.12)]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-royal transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="h-4.5 w-4.5 text-white" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[13.5px] leading-tight font-bold text-navy">{r.name}</span>
                      <span className="block text-[12px] leading-tight text-slate-text">{r.sub}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-royal opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <CoordLabel text="SYS.ROBOTICS // 23.87°N 90.41°E" className="mt-12 block text-center" />
      </div>

      <div className="relative mx-auto hidden max-w-7xl justify-center pt-2 pb-9 sm:flex">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-slate-text uppercase transition-colors hover:text-royal"
        >
          Scroll to explore
          <span className="flex h-9 w-[22px] justify-center rounded-full border border-navy/25 pt-1.5">
            <span className="scroll-dot h-2 w-[3px] rounded-full bg-royal" />
          </span>
        </a>
      </div>
    </section>
  );
}
