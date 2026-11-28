import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Award, CalendarDays, MapPin, ShieldAlert } from "lucide-react";
import { ACHIEVEMENTS, HERO_IMAGES, PROJECTS } from "@/data/site";
import { CircuitRing, Dots, EyebrowPill, Gear, Parallax, Reveal, Sparkle, WavyLines } from "./decor";
import DecryptHeading from "./DecryptHeading";

/** Testimonials-image layout: a white rounded panel with Robayet's own
 *  photos scattered across the top (hero shots + project images), a small
 *  pill, a two-tone centred heading, and the video's black pill button.
 *  No testimonials are invented — the collage is his own photos, the
 *  heading and copy are his achievement facts. */
const COLLAGE_TILES = [
  { src: HERO_IMAGES[0].src, cls: "left-[4%] top-6 -rotate-[4deg]", delay: "0s", rot: "-4deg" },
  { src: HERO_IMAGES[1].src, cls: "left-[17%] top-16 rotate-[3deg]", delay: "0.8s", rot: "3deg" },
  { src: HERO_IMAGES[2].src, cls: "left-[30%] top-5 -rotate-[2deg]", delay: "1.6s", rot: "-2deg" },
  { src: PROJECTS[0].image, cls: "right-[30%] top-8 rotate-[2deg]", delay: "0.4s", rot: "2deg" },
  { src: PROJECTS[1].image, cls: "right-[17%] top-16 -rotate-[3deg]", delay: "1.2s", rot: "-3deg" },
  { src: PROJECTS[2].image, cls: "right-[4%] top-6 rotate-[4deg]", delay: "2s", rot: "4deg" },
] as const;

export default function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-20 overflow-hidden bg-offwhite/60 py-20 lg:py-28">
      <Dots className="absolute top-10 left-6 hidden h-24 w-32 lg:block" />
      <WavyLines className="pointer-events-none absolute top-6 right-0 hidden w-[340px] opacity-[0.14] lg:block" />
      <Sparkle float className="absolute top-20 right-[12%] hidden h-6 w-6 lg:block" />
      <Gear className="pointer-events-none absolute -left-8 bottom-40 hidden h-24 w-24 opacity-50 lg:block" spin="rev" />
      <Parallax speed={0.07} className="absolute -right-14 bottom-8 hidden w-[280px] opacity-60 lg:block">
        <CircuitRing className="h-auto w-full" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Collage panel — the testimonials reference, rebuilt with his photos */}
        <Reveal>
          <div className="card-float-sm relative overflow-hidden rounded-[32px] bg-white px-6 pt-10 pb-14 text-center sm:px-10 lg:pt-56 lg:pb-16">
            {/* mobile: a small row of his photos above the heading */}
            <div className="mb-8 flex justify-center gap-3 lg:hidden" aria-hidden="true">
              {HERO_IMAGES.map((img, i) => (
                <div
                  key={img.src}
                  className={`collage-bob w-16 overflow-hidden rounded-xl shadow-[0_10px_24px_rgba(7,28,73,0.16)] ${
                    i === 0 ? "-rotate-3" : i === 1 ? "rotate-2" : "-rotate-2"
                  }`}
                  style={{ "--cb-delay": `${i * 0.8}s`, "--cb-rot": i === 1 ? "2deg" : "-2deg" } as CSSProperties}
                >
                  <Image src={img.src} alt="" width={128} height={160} className="aspect-[4/5] w-full object-cover" />
                </div>
              ))}
            </div>

            {/* desktop: scattered tiles across the top of the panel */}
            {COLLAGE_TILES.map((t) => (
              <div
                key={t.src}
                aria-hidden="true"
                className={`collage-bob absolute hidden w-24 overflow-hidden rounded-2xl shadow-[0_14px_30px_rgba(7,28,73,0.18)] lg:block xl:w-28 ${t.cls}`}
                style={{ "--cb-delay": t.delay, "--cb-rot": t.rot } as CSSProperties}
              >
                <Image src={t.src} alt="" width={224} height={280} className="aspect-[4/5] w-full object-cover" />
              </div>
            ))}

            <div className="relative">
              <EyebrowPill tone="cyan">Achievements</EyebrowPill>
              <DecryptHeading
                className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-[44px]"
                segments={[
                  { text: "Learning Through", br: true },
                  { text: "Competition.", cls: "text-slate-text/60" },
                ]}
              />
              <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-slate-text">
                National robotics competitions, taken part in as a member of Team GCCRC.
              </p>
              <a
                href="#experience"
                className="btn-black-pill group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white"
              >
                See My Journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Tilted pastel cards — unchanged */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.id} delay={i * 140} from="tilt" className="h-full">
              <article
                className={`group card-float-sm flex h-full flex-col rounded-[24px] p-7 transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_24px_50px_rgba(7,28,73,0.14)] sm:p-8 ${
                  i === 0 ? "rotate-[-1.6deg] bg-lightcyan" : "rotate-[1.4deg] bg-[#EAF0FF] md:mt-10"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal shadow-[0_8px_20px_rgba(7,59,189,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Award className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-royal/25 bg-white/80 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-royal uppercase">
                    {a.category}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[25px] leading-tight font-bold text-navy">{a.event}</h3>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-navy/70">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-royal" aria-hidden="true" />
                    {a.venue}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-royal" aria-hidden="true" />
                    {a.date}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-2.5">
                  {a.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[14.5px] leading-relaxed text-navy/85">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-navy/10 pt-4 text-[12.5px] tracking-wide text-navy/50 uppercase">
                  Certificate scan — add when available
                </p>

                {a.verificationNote && (
                  <div className="mt-5 flex gap-3 rounded-2xl border border-amber-400/50 bg-amber-100/70 p-4">
                    <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                    <p className="text-[13px] leading-relaxed text-amber-900/90">
                      <strong className="font-semibold">Result under verification. </strong>
                      {a.verificationNote}
                    </p>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
