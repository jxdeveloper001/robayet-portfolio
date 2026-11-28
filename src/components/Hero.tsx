"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { HERO_IMAGES } from "@/data/site";
import { CircuitSpread, Reveal, StaggerWords } from "./decor";

/** Hero V6 — the user's new reference image, built in code:
 *  soft halo ellipse above a huge centred headline (word rotator kept —
 *  the reference shows "Robots." in the cyan pill), then the wide
 *  horizontal circuit spread with Robayet's photo in the centre ring,
 *  then the intro paragraph and the two buttons. One photo in the ring
 *  (hero-1); the fact cards, robot chips, meta line, scroll cue and
 *  glitch slideshow from V3–V5 are gone — the reference has none of them.
 *  The dialog still opens from the Projects cards. */
const ROTATE_WORDS = [
  { word: "Possibilities.", pill: "bg-royal text-white shadow-[0_14px_30px_rgba(7,59,189,0.35)]" },
  { word: "Robots.", pill: "bg-cyan-bright text-navy shadow-[0_14px_30px_rgba(22,188,235,0.4)]" },
  { word: "Ideas.", pill: "bg-navy text-white shadow-[0_14px_30px_rgba(7,28,73,0.4)]" },
] as const;

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);

  // Headline word rotator — pauses under reduced motion (static first word).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setWordIdx((i) => (i + 1) % ROTATE_WORDS.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden bg-white pt-[104px]">
      <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 lg:pt-14 lg:pb-20">
        {/* soft halo ellipse above the headline, like the reference */}
        <div
          aria-hidden="true"
          className="mx-auto h-14 w-[min(860px,82vw)] rounded-[100%] bg-lightcyan blur-2xl sm:h-16"
        />

        {/* centred headline — rotator kept, reference shows "Robots." */}
        <div className="text-center">
          <Reveal>
            <h1 className="mx-auto mt-4 max-w-5xl font-display text-[44px] leading-[1.04] font-extrabold tracking-tight text-navy sm:text-6xl lg:text-[84px]">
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
        </div>

        {/* circuit spread with the photo in the centre ring */}
        <Reveal delay={150} from="scale">
          <div className="relative mx-auto mt-10 max-w-6xl overflow-hidden sm:overflow-visible lg:mt-12">
            <div className="relative left-1/2 w-[720px] -translate-x-1/2 sm:left-auto sm:w-full sm:translate-x-0">
              <CircuitSpread className="h-auto w-full" />
              <div className="absolute top-1/2 left-1/2 aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[5px] border-white shadow-[0_20px_50px_rgba(7,28,73,0.28)]">
                <Image
                  src={HERO_IMAGES[0].src}
                  alt={HERO_IMAGES[0].alt}
                  fill
                  sizes="300px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* intro paragraph + buttons, below the pattern like the reference */}
        <Reveal delay={220}>
          <p className="mx-auto mt-12 max-w-2xl text-center text-[17px] leading-relaxed text-slate-text">
            I&apos;m Md. Robayet Hossain, a student passionate about robotics, technology, and
            computer science. I enjoy exploring innovative ideas, participating in robotics
            competitions, and contributing to technology-driven communities.
          </p>
        </Reveal>

        <Reveal delay={300}>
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
      </div>
    </section>
  );
}
