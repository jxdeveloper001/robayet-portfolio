"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** Entry preloader — Vengeance UI's Kinetic Text Loader idea (tracked
 *  letters + one orbiting dot), rebuilt for "ROBAYET" with a GSAP letter
 *  rise and a progress line. Plays ~1.3s, then the navy curtain lifts and
 *  the hero intro starts (via the `robayet:ready` event). Skipped entirely
 *  under prefers-reduced-motion. */
export default function Preloader() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true);
      window.dispatchEvent(new Event("robayet:ready"));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".preloader-letter",
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.055, ease: "power3.out", delay: 0.1 },
      );
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.15, ease: "power2.inOut", delay: 0.15 },
      );
      gsap.to(rootRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
        delay: 1.35,
        onComplete: () => {
          setGone(true);
          window.dispatchEvent(new Event("robayet:ready"));
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-navy"
    >
      <div ref={lettersRef} className="relative">
        <div
          className="absolute top-[34px] left-[72px] z-10 h-[7px] w-[7px] rounded-full bg-cyan-bright"
          style={{ animation: "ktl-dotMove 1800ms cubic-bezier(0.25,0.25,0.75,0.75) infinite" }}
        />
        <p className="relative m-0 font-display text-[13vw] leading-none font-extrabold tracking-[0.08em] whitespace-nowrap text-white sm:text-7xl">
          {"ROBAYET".split("").map((ch, i) => (
            <span key={i} className="preloader-letter inline-block">
              {ch}
            </span>
          ))}
        </p>
        <p className="preloader-letter mt-4 text-center text-[11px] font-semibold tracking-[0.5em] text-white/50 uppercase">
          Robotics · Portfolio
        </p>
      </div>
      <div className="mt-10 h-[2px] w-44 overflow-hidden rounded-full bg-white/15">
        <div ref={barRef} className="h-full w-full origin-left bg-cyan-bright" />
      </div>
    </div>
  );
}
