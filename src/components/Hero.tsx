"use client";

import HeroMechanism from "./HeroMechanism";
import MechanicalLabHeading from "./MechanicalLabHeading";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pt-[72px] sm:pt-[76px]">
      {/* aurora wash behind the hero, blue/cyan only */}
      <div aria-hidden="true" className="boot-wash pointer-events-none absolute inset-0 overflow-hidden">
        <div className="anim-aurora absolute -top-32 left-[8%] h-[420px] w-[520px] rounded-full bg-cyan-bright/25 blur-[110px]" />
        <div className="anim-aurora-slow absolute top-40 right-[6%] h-[380px] w-[460px] rounded-full bg-royal/20 blur-[120px]" />
        <div className="anim-aurora absolute top-[420px] left-[38%] h-[300px] w-[380px] rounded-full bg-navy/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-4 pb-[94px] sm:px-8 lg:pt-6 lg:pb-[110px]">
        {/* soft halo ellipse above the headline */}
        <div
          aria-hidden="true"
          className="boot-wash mx-auto h-8 w-[min(880px,84vw)] rounded-[100%] bg-lightcyan blur-2xl sm:h-10"
        />

        {/* Custom mechanical engineering heading: EXPLORE MY LAB */}
        <div className="boot-hero-headline text-center">
          <MechanicalLabHeading />
        </div>

        {/* LOCKED HERO MECHANISM — preserved visually & structurally, with coordinated power-on entrance */}
        <div className="relative mx-auto mt-4 max-w-7xl lg:mt-8">
          <HeroMechanism />
        </div>

        {/* Original below-mechanism intro block */}
        <div className="boot-hero-intro mt-16 text-center lg:mt-[120px]">
          <h2 className="font-display text-[16px] leading-tight font-extrabold tracking-tight text-navy sm:text-[22px] lg:text-[26px]">
            Meet Robayet: Your <span className="text-royal">Robotics Partner.</span>
          </h2>

          <p className="hero-intro-shine mx-auto mt-6 max-w-2xl text-[18px] leading-[1.68] sm:text-[19px]">
            I&apos;m Md. Robayet Hossain, a student passionate about robotics, technology, and
            computer science. I enjoy exploring innovative ideas, participating in robotics
            competitions, and contributing to technology-driven communities.
          </p>

          <p aria-hidden="true" className="mt-9 -rotate-1 font-hand text-[30px] leading-none font-semibold text-royal">
            — Robayet
          </p>
        </div>
      </div>
    </section>
  );
}
