"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { HERO_IMAGES } from "@/data/site";
import {
  BotDoodle,
  EyebrowPill,
  Gear,
  Reveal,
  Sparkle,
  WavyLines,
} from "./decor";

/** Vengeance UI's Interactive Particles, loaded lazily and desktop-only
 *  (three.js is heavy; phones and reduced-motion users get the photo). */
const ParticlePhoto = dynamic(() => import("./ParticlePhoto"), { ssr: false });

/** About — Creatiwise "About us" structure, our content and colors:
 *  pill + big heading + one tight paragraph on the left; Robayet's own
 *  photos on the right; below, a navy banner with his real headline stat
 *  (Top 20 · NRC 2026) and pills of his core skills. Details trimmed —
 *  the interest cards and "At a glance" panel are gone; those facts live
 *  in Skills / Education / Experience. */
const SKILL_PILLS = ["Python", "HTML", "Arduino", "ESP32", "Prompt Engineering"];

export default function About() {
  const [particleOn, setParticleOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setParticleOn(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      {/* wavy-line motif from the reference, top-left corner */}
      <WavyLines className="pointer-events-none absolute -top-4 left-0 hidden w-[380px] opacity-[0.16] lg:block" />
      <Sparkle float className="absolute top-24 right-[46%] hidden h-7 w-7 lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          {/* Left — pill, heading, one tight paragraph, signature */}
          <div>
            <Reveal>
              <EyebrowPill tone="cyan">About Me</EyebrowPill>
              <h2 className="mt-6 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl">
                Meet Robayet:
                <br />
                Your <span className="text-royal">Robotics Partner.</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-slate-text">
                I&apos;m an HSC Science student at Gazipur Cantonment College, expecting to
                complete my Higher Secondary Certificate in 2027. My interests sit where
                hardware meets software — computer science, robotics and automation, embedded
                systems, and AI — and I put them to work in the GCCRC, our college robotics
                club, and in national competitions as a member of Team GCCRC.
              </p>
              {/* handwritten signature (Roman video accent, kept from V4) */}
              <p aria-hidden="true" className="mt-6 -rotate-1 font-hand text-[30px] font-semibold leading-none text-royal">
                — Robayet
              </p>
            </Reveal>
          </div>

          {/* Right — his own photos, like the reference's B&W pair */}
          <Reveal delay={150} from="scale" className="relative">
            <div className="relative mx-auto max-w-[480px]">
              <Gear className="absolute -top-8 -left-8 hidden h-20 w-20 opacity-90 sm:block" spin="rev" />
              <BotDoodle className="absolute -right-4 -bottom-8 z-10 hidden h-20 w-20 -rotate-6 sm:block" />
              {/* V10 — his photo as WebGL particles: move the cursor and
                  the photo scatters and flows around it. Desktop only;
                  phones and reduced motion get the plain photo. */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-navy shadow-[0_24px_50px_rgba(7,28,73,0.16)]">
                {particleOn ? (
                  <ParticlePhoto src={HERO_IMAGES[0].src} className="h-full w-full" />
                ) : (
                  <Image
                    src={HERO_IMAGES[0].src}
                    alt={HERO_IMAGES[0].alt}
                    width={960}
                    height={1200}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="aspect-[4/5] w-full object-cover"
                  />
                )}
              </div>
              {particleOn && (
                <p className="pointer-events-none absolute -bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-navy px-4 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white shadow-lg">
                  Move your cursor — the photo is made of particles
                </p>
              )}
              <div className="absolute -bottom-8 -left-4 w-36 rotate-[-5deg] overflow-hidden rounded-2xl border-4 border-white shadow-[0_16px_36px_rgba(7,28,73,0.22)] sm:-left-10 sm:w-44">
                <Image
                  src={HERO_IMAGES[1].src}
                  alt={HERO_IMAGES[1].alt}
                  width={352}
                  height={440}
                  sizes="176px"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="anim-float absolute -right-3 top-8 sm:-right-6">
                <div className="rounded-2xl bg-white px-4 py-3 shadow-[0_14px_32px_rgba(7,28,73,0.16)]">
                  <p className="font-display text-[15px] leading-none font-bold text-navy">Team GCCRC</p>
                  <p className="mt-1 text-[12px] text-slate-text">National competitions</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Navy banner — the reference's black "40%" card, our real stat */}
        <Reveal delay={120}>
          <div className="relative mt-20 overflow-hidden rounded-[28px] bg-navy px-7 py-10 text-white sm:px-10 lg:px-14">
            <WavyLines tone="#16BCEB" lines={4} className="pointer-events-none absolute top-0 right-0 h-full w-[420px] opacity-20" />
            <Gear className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 opacity-20" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-baseline gap-5">
                <span className="font-display text-6xl leading-none font-black text-cyan-bright sm:text-7xl">
                  Top 20
                </span>
                <span className="max-w-xs text-[15px] leading-snug text-white/75">
                  Robo Soccer · National Robotics Championship 2026, IUBAT
                </span>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {SKILL_PILLS.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-white/25 bg-white/8 px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:border-cyan-bright hover:text-cyan-bright"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
