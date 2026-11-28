"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { HERO_IMAGES } from "@/data/site";
import { CircuitSpread, Reveal, StaggerWords } from "./decor";

/** Hero V6 — the user's circuit-spread reference, built in code:
 *  soft halo ellipse above a huge centred headline (word rotator kept —
 *  the reference shows "Robots." in the cyan pill), then the wide
 *  horizontal circuit spread with Robayet's photo in the centre ring,
 *  then the intro paragraph and the two buttons.
 *  V7: the ring holds a 3-photo slideshow (his 3 photos, one at a
 *  time, 5s apart) with a Spider-Verse glitch on the image AND the
 *  round container together, and a gentle float on the container. */
const ROTATE_WORDS = [
  { word: "Possibilities.", pill: "bg-royal text-white shadow-[0_14px_30px_rgba(7,59,189,0.35)]" },
  { word: "Robots.", pill: "bg-cyan-bright text-navy shadow-[0_14px_30px_rgba(22,188,235,0.4)]" },
  { word: "Ideas.", pill: "bg-navy text-white shadow-[0_14px_30px_rgba(7,28,73,0.4)]" },
] as const;

const INTERVAL_MS = 5000; // one photo at a time, change every 5 seconds
const GLITCH_SWAP_MS = 230; // image swaps mid-glitch, when the frame is torn
const GLITCH_TOTAL_MS = 580;

/** The three hero photos in the centre ring. No cross-dissolve: the
 *  whole round container GLITCHES — shake, slices, RGB-split ghosts —
 *  and the new photo lands mid-glitch, then the frame settles smooth.
 *  Reuses the V3 glitch CSS (.glitching / .glitch-target / ghosts /
 *  .hero-slide). Floats gently in its normal state (anim-hero-float).
 *  Auto-advance pauses on hover and when the section leaves the
 *  viewport. Reduced motion: instant swap, no auto-advance, no glitch. */
function RingSlideshow() {
  const [index, setIndex] = useState(0);
  const [ghostSrc, setGhostSrc] = useState<string | null>(null);
  const [glitching, setGlitching] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const advance = useCallback(() => {
    if (glitching) return;
    const next = (indexRef.current + 1) % HERO_IMAGES.length;
    if (reducedMotion) {
      indexRef.current = next;
      setIndex(next);
      return;
    }
    // start the glitch on the outgoing photo
    setGhostSrc(HERO_IMAGES[indexRef.current].src);
    setGlitching(true);
    timers.current.push(
      window.setTimeout(() => {
        indexRef.current = next;
        setIndex(next);
      }, GLITCH_SWAP_MS),
      window.setTimeout(() => {
        setGlitching(false);
        setGhostSrc(null);
      }, GLITCH_TOTAL_MS),
    );
  }, [glitching, reducedMotion]);

  useEffect(() => {
    if (paused || !inView || reducedMotion) return;
    const t = window.setInterval(advance, INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [paused, inView, reducedMotion, advance]);

  return (
    <div
      ref={frameRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Md. Robayet Hossain at a robotics championship"
      className={`absolute top-1/2 left-1/2 aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 ${glitching ? "glitching" : ""}`}
    >
      {/* gentle float in the normal state */}
      <div className="anim-hero-float h-full w-full">
        {/* the round container — glitches together with the photo */}
        <div className="glitch-target relative h-full w-full overflow-hidden rounded-full border-[5px] border-white shadow-[0_20px_50px_rgba(7,28,73,0.28)]">
          {HERO_IMAGES.map((img, i) => (
            <div
              key={img.src}
              className={`hero-slide absolute inset-0 ${i === index ? "is-active" : ""}`}
              aria-hidden={i !== index}
            >
              <Image
                src={img.src}
                alt={i === index ? img.alt : ""}
                fill
                sizes="300px"
                className="object-cover object-top"
                priority={i === 0}
              />
            </div>
          ))}

          {/* RGB-split ghosts of the outgoing photo, visible only mid-glitch */}
          {ghostSrc && (
            <>
              <div aria-hidden="true" className="glitch-ghost-a pointer-events-none absolute inset-0 mix-blend-screen">
                <Image
                  src={ghostSrc}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                  style={{ filter: "sepia(1) saturate(4) hue-rotate(-45deg)" }}
                />
              </div>
              <div aria-hidden="true" className="glitch-ghost-b pointer-events-none absolute inset-0 mix-blend-screen">
                <Image
                  src={ghostSrc}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                  style={{ filter: "sepia(1) saturate(4) hue-rotate(140deg)" }}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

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

        {/* circuit spread with the photo slideshow in the centre ring */}
        <Reveal delay={150} from="scale">
          <div className="relative mx-auto mt-10 max-w-6xl overflow-hidden sm:overflow-visible lg:mt-12">
            <div className="relative left-1/2 w-[720px] -translate-x-1/2 sm:left-auto sm:w-full sm:translate-x-0">
              <CircuitSpread className="circuit-glow h-auto w-full" />
              <RingSlideshow />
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
