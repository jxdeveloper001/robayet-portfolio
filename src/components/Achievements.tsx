import { Award, CalendarDays, MapPin, ShieldAlert } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/site";
import { CurvedLoop, DecorImg, Dots, EyebrowPill, Parallax, Reveal } from "./decor";

/** Video "testimonials" layout: tilted pastel cards on white,
 *  straightening + lifting on hover. */
export default function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-20 overflow-hidden bg-offwhite/60 py-20 lg:py-28">
      <Dots className="absolute top-10 left-6 hidden h-24 w-32 lg:block" />
      <Parallax speed={0.07} className="absolute -right-14 bottom-8 hidden w-[280px] opacity-70 lg:block">
        <DecorImg src="/decor/circuit-ring.jpg" width={736} height={736} motion="anim-sway anim-glow" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_2fr] lg:gap-10">
          {/* Left — heading, like the video's testimonial intro */}
          <div>
            <Reveal from="left">
              <EyebrowPill tone="cyan">Achievements</EyebrowPill>
              <h2 className="mt-6 font-display text-4xl leading-[1.06] font-bold tracking-tight text-navy sm:text-[44px]">
                Learning Through <span className="text-royal">Competition.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-slate-text">
                National robotics competitions, taken part in as a member of Team GCCRC.
              </p>
              <CurvedLoop className="mt-8 hidden w-44 opacity-70 lg:block" />
            </Reveal>
          </div>

          {/* Right — tilted pastel cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal
                key={a.id}
                delay={i * 140}
                from="tilt"
                className="h-full"
              >
                <article
                  className={`card-float-sm flex h-full flex-col rounded-[24px] p-7 transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_24px_50px_rgba(7,28,73,0.14)] sm:p-8 ${
                    i === 0 ? "rotate-[-1.6deg] bg-lightcyan" : "rotate-[1.4deg] bg-[#EAF0FF] md:mt-10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal shadow-[0_8px_20px_rgba(7,59,189,0.35)]">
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
                    Certificate image placeholder — add certificate scans when available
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

        <Reveal delay={200}>
          <p className="mt-10 text-[13px] leading-relaxed text-slate-text/80">
            No award badges are shown here — only participation and results as stated in the CV
            or as reported by the participant.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
