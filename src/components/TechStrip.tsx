"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Cpu, Code2, Sparkles } from "lucide-react";
import { Reveal } from "./decor";

const TECH = [
  { icon: Bot, label: "Arduino" },
  { icon: Cpu, label: "ESP32" },
  { icon: Code2, label: "Python" },
  { icon: Code2, label: "HTML" },
  { icon: Sparkles, label: "Prompt Engineering" },
] as const;

export default function TechStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  const paused = !inView || tabHidden;
  // Two sets per half guarantee zero blank gap across wide viewports
  const trackHalf = [...TECH, ...TECH];

  return (
    <section
      ref={sectionRef}
      aria-label="Technologist — Technologies Robayet works with"
      className="relative overflow-hidden border-y border-navy/6 bg-white py-10 sm:py-12"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-[10.5px] font-semibold tracking-[0.26em] text-royal uppercase">
            Technologist
          </p>
          <p className="mt-2 font-display text-[21px] leading-snug font-bold text-navy sm:text-[23px]">
            Technologies I work with
          </p>
        </Reveal>

        {/* Minimal inline mechanical trace rail above the marquee stream */}
        <div
          aria-hidden="true"
          className="mx-auto mt-5 flex max-w-2xl items-center gap-2.5 px-4 opacity-80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-royal/45" />
          <span className="h-px flex-1 bg-gradient-to-r from-royal/25 via-cyan-bright/45 to-royal/25" />
          <span className={`h-2 w-2 rounded-full bg-cyan-bright ${paused ? "" : "node-pulse"}`} />
          <span className="h-px flex-1 bg-gradient-to-r from-royal/25 via-cyan-bright/45 to-royal/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-royal/45" />
        </div>

        <div className="tech-marquee-mask relative mt-5 overflow-hidden">
          <div
            className={`tech-marquee-track flex w-max items-center will-change-transform ${
              paused ? "tech-track-paused" : ""
            }`}
          >
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {trackHalf.map((t, idx) => {
                  const Icon = t.icon;
                  return (
                    <li
                      key={`${copy}-${t.label}-${idx}`}
                      className="group mx-8 flex items-center gap-2.5 py-1 text-slate-text transition-all duration-300 hover:-translate-y-0.5 hover:text-royal lg:mx-14"
                    >
                      <Icon
                        className="h-5 w-5 text-royal/75 transition-all duration-300 group-hover:scale-110 group-hover:text-royal"
                        aria-hidden="true"
                      />
                      <span className="text-[16px] font-semibold tracking-tight whitespace-nowrap">
                        {t.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
