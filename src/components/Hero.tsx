import { ArrowDown, ArrowRight, Mail, MapPin } from "lucide-react";
import HeroSlideshow from "./HeroSlideshow";
import { CircuitCorner, CoordLabel, Reveal } from "./decor";
import { SITE } from "@/data/site";

export default function Hero() {
  return (
    <section id="home" className="tech-grid relative overflow-hidden pt-[72px]">
      <CircuitCorner className="pointer-events-none absolute top-24 -left-6 hidden w-44 opacity-60 lg:block" />
      <CircuitCorner className="pointer-events-none absolute right-0 bottom-24 hidden w-44 opacity-40 lg:block" flip />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pt-20 lg:pb-24">
        {/* Left — copy */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 border border-royal/20 bg-lightcyan px-3.5 py-2 text-[11px] font-semibold tracking-[0.24em] text-royal uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-bright node-pulse" aria-hidden="true" />
              Robotics • Technology • Innovation
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[42px] leading-[1.04] font-bold tracking-tight text-navy sm:text-6xl lg:text-[64px]">
              Exploring Technology.
              <br />
              Building{" "}
              <span className="relative whitespace-nowrap text-royal">
                Possibilities.
                <span aria-hidden="true" className="absolute right-0 -bottom-1 left-0 h-[5px] bg-cyan-bright/70" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate-text">
              I&apos;m Md. Robayet Hossain, a student passionate about robotics, technology, and
              computer science. I enjoy exploring innovative ideas, participating in robotics
              competitions, and contributing to technology-driven communities.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="group inline-flex items-center gap-2 bg-royal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
              >
                Explore My Journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-navy/20 bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-royal hover:text-royal"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get In Touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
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

        {/* Right — slideshow */}
        <Reveal delay={200} className="mx-auto w-full max-w-[520px]">
          <HeroSlideshow />
        </Reveal>
      </div>

      <div className="relative mx-auto hidden max-w-7xl justify-center pb-8 sm:flex">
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
      <div className="sr-only">
        <a href="#about">
          <ArrowDown aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
