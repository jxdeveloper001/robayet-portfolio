"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_IMAGES } from "@/data/site";

const INTERVAL_MS = 4500;
const GLITCH_SWAP_MS = 230; // image swaps mid-glitch, when the frame is torn
const GLITCH_TOTAL_MS = 580;

/**
 * Round slideshow of the three supplied hero photos.
 *
 * The photos sit in a ROUND frame that floats gently, wrapped in a
 * gradient ring with a slowly rotating dashed orbit. When the photo
 * changes, there is NO cross-dissolve: the whole round container
 * GLITCHES — it shakes, slices and RGB-splits — and the new photo
 * lands mid-glitch, then the frame settles smooth.
 *
 * Auto-advance pauses on hover, on manual selection, and when the
 * section leaves the viewport. Reduced motion: instant swap, no
 * auto-advance, no glitch.
 */
export default function HeroSlideshow() {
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

  const advance = useCallback(
    (to?: number) => {
      if (glitching) return;
      const next = to ?? (indexRef.current + 1) % HERO_IMAGES.length;
      if (next === indexRef.current) return;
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
    },
    [glitching, reducedMotion],
  );

  useEffect(() => {
    if (paused || !inView || reducedMotion) return;
    const t = setInterval(() => advance(), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused, inView, reducedMotion, advance]);

  const goTo = useCallback(
    (i: number) => {
      advance(i);
      setPaused(true); // manual interaction pauses autoplay
    },
    [advance],
  );

  return (
    <div
      ref={frameRef}
      className={`relative ${glitching ? "glitching" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Md. Robayet Hossain at a robotics championship"
    >
      {/* floating round frame */}
      <div className="anim-hero-float relative mx-auto aspect-square w-full max-w-[520px]">
        {/* rotating dashed orbit ring */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="svg-spin-slow pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] sm:-inset-4 sm:h-[calc(100%+32px)] sm:w-[calc(100%+32px)]"
        >
          <circle cx="50" cy="50" r="49" fill="none" stroke="#16BCEB" strokeWidth="0.55" strokeDasharray="1.5 3.2" strokeLinecap="round" opacity="0.8" />
          <circle cx="50" cy="1" r="1.6" fill="#073BBD" />
          <circle cx="50" cy="99" r="1.1" fill="#16BCEB" />
        </svg>
        {/* second orbit, counter-rotating, fainter */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="svg-spin-slow-rev pointer-events-none absolute -inset-7 h-[calc(100%+56px)] w-[calc(100%+56px)] opacity-50 sm:-inset-9 sm:h-[calc(100%+72px)] sm:w-[calc(100%+72px)]"
        >
          <circle cx="50" cy="50" r="49" fill="none" stroke="#073BBD" strokeWidth="0.4" strokeDasharray="0.8 4.5" strokeLinecap="round" />
          <circle cx="50" cy="1" r="1.2" fill="#16BCEB" />
        </svg>

        {/* gradient ring + the round photo */}
        <div className="card-float relative h-full w-full rounded-full bg-gradient-to-br from-royal via-cyan-bright to-royal p-[7px] shadow-[0_24px_60px_rgba(7,59,189,0.28)]">
          <div className="glitch-target relative h-full w-full overflow-hidden rounded-full bg-offwhite">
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
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover object-top"
                  priority={i === 0}
                />
              </div>
            ))}

            {/* RGB-split ghosts of the outgoing photo, visible only mid-glitch */}
            {ghostSrc && (
              <>
                <div aria-hidden="true" className="glitch-ghost-a pointer-events-none absolute inset-0 mix-blend-screen">
                  <Image src={ghostSrc} alt="" fill sizes="520px" className="object-cover object-top" style={{ filter: "sepia(1) saturate(4) hue-rotate(-45deg)" }} />
                </div>
                <div aria-hidden="true" className="glitch-ghost-b pointer-events-none absolute inset-0 mix-blend-screen">
                  <Image src={ghostSrc} alt="" fill sizes="520px" className="object-cover object-top" style={{ filter: "sepia(1) saturate(4) hue-rotate(140deg)" }} />
                </div>
              </>
            )}

            {/* photo counter chip */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-royal/70">
              IMG {String(index + 1).padStart(2, "0")} / {String(HERO_IMAGES.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>

      {/* slide indicators */}
      <div className="mt-7 flex items-center justify-center gap-2.5" role="tablist" aria-label="Choose hero photo">
        {HERO_IMAGES.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show photo ${i + 1} of ${HERO_IMAGES.length}`}
            onClick={() => goTo(i)}
            className={`h-[3px] transition-all duration-500 ${
              i === index ? "w-10 bg-royal" : "w-5 bg-navy/20 hover:bg-cyan-bright"
            }`}
          />
        ))}
        <span className="ml-2 text-[11px] font-medium tracking-[0.14em] text-slate-text uppercase">
          {paused ? "Paused" : "Auto-playing"}
        </span>
      </div>
    </div>
  );
}
