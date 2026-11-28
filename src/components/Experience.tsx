"use client";

import { useEffect, useState } from "react";
import { EXPERIENCE } from "@/data/site";
import { CircuitCorner, EyebrowPill, Parallax, Reveal } from "./decor";

/** Experience as Alchemy's "Three steps" section: a navy visual panel on
 *  the left shows the active role; on the right the roles are clickable
 *  steps — the active one is bold black with a filling progress underline,
 *  the other stays faded grey. Steps auto-advance every 5s and pause on
 *  hover or under reduced motion. Chronological order: Media → Organizing. */
const STEPS = [...EXPERIENCE].reverse();

export default function Experience() {
  // Default: the current role (Organizing Secretary), last step.
  const [active, setActive] = useState(STEPS.length - 1);
  const [paused, setPaused] = useState(false);
  const item = STEPS[active];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % STEPS.length), 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section id="experience" className="scroll-mt-20 bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* full-width soft panel, like the video's "Focus on impact" band */}
        <div
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-lightcyan via-[#EAF3FF] to-white px-6 py-14 sm:px-10 lg:px-14 lg:py-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* circuit-corner artwork, drawn in code, at the band edges */}
          <Parallax speed={-0.05} className="absolute -top-10 -left-10 w-56 opacity-60 sm:w-72">
            <CircuitCorner className="h-auto w-full" />
          </Parallax>
          <Parallax speed={0.05} className="absolute -right-10 -bottom-10 w-56 rotate-180 opacity-60 sm:w-72">
            <CircuitCorner className="h-auto w-full" />
          </Parallax>

          <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
            {/* Left — navy visual panel for the active role */}
            <Reveal from="left">
              <div className="relative overflow-hidden rounded-[24px] bg-navy p-7 text-white shadow-[0_24px_50px_rgba(7,28,73,0.3)] sm:p-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 right-4 font-display text-[110px] leading-none font-black text-white/8 select-none"
                >
                  0{active + 1}
                </span>
                <div key={active} className="intro-rise relative">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase ${
                      item.current ? "bg-cyan-bright text-navy" : "bg-white/15 text-white"
                    }`}
                  >
                    {item.status}
                  </span>
                  <h3 className="mt-5 font-display text-[28px] leading-tight font-bold sm:text-[32px]">
                    {item.role}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-white/60 uppercase">
                    {item.org}
                  </p>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">{item.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-white/20 bg-white/8 px-3 py-1.5 text-[12.5px] font-medium text-white/90"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Right — heading + copy + clickable steps */}
            <div>
              <Reveal>
                <EyebrowPill>Experience</EyebrowPill>
                <h2 className="mt-6 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl">
                  Leadership Beyond the <span className="text-royal">Classroom.</span>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-slate-text">
                  Student-club leadership at the Gazipur Cantonment College Robotics Club (GCCRC)
                  — organizing activities, coordinating events, and running the club&apos;s media.
                </p>
                <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-slate-text">
                  Two roles, one club: first shaping how GCCRC shows its work to the world, now
                  helping run the club itself.
                </p>
              </Reveal>

              {/* Steps — click to switch the active role */}
              <Reveal delay={200}>
                <div className="mt-8" role="tablist" aria-label="GCCRC roles">
                  {STEPS.map((s, i) => {
                    const isActive = i === active;
                    return (
                      <button
                        key={s.role}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActive(i)}
                        className="group block w-full border-b border-navy/10 py-5 text-left transition-colors first:border-t hover:bg-white/40"
                      >
                        <span
                          className={`flex items-baseline gap-3 font-display text-[24px] leading-tight font-bold transition-colors duration-300 sm:text-[28px] ${
                            isActive ? "text-navy" : "text-slate-text/45 group-hover:text-slate-text/70"
                          }`}
                        >
                          <span className="font-mono text-[12px] font-semibold tracking-[0.18em] text-royal/70">
                            0{i + 1}
                          </span>
                          {s.role}
                        </span>
                        <span className="mt-3 block h-[3px] w-full overflow-hidden rounded-full bg-navy/8">
                          {isActive && (
                            <span
                              key={active}
                              data-paused={paused}
                              className="step-progress block h-full rounded-full bg-royal"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <a
                  href="#projects"
                  className="btn-press group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal hover:shadow-[0_14px_30px_rgba(7,59,189,0.35)]"
                >
                  See what we built
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
