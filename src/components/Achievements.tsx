import { Award, CalendarDays, MapPin, ShieldAlert } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/site";
import { Reveal, SectionLabel } from "./decor";

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-20 bg-navy py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-cyan-bright uppercase">
            <span className="h-px w-10 bg-cyan-bright" aria-hidden="true" />
            04 / Achievements
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
            Learning Through <span className="text-cyan-bright">Competition.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-white/65">
            National robotics competitions, taken part in as a member of Team GCCRC.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.id} delay={i * 120} className="h-full">
              <article className="flex h-full flex-col border border-white/15 bg-white/[0.04] p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center bg-royal">
                    <Award className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                  <span className="border border-cyan-bright/40 bg-cyan-bright/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-cyan-bright uppercase">
                    {a.category}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[26px] leading-tight font-bold">{a.event}</h3>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-white/70">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-cyan-bright" aria-hidden="true" />
                    {a.venue}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-cyan-bright" aria-hidden="true" />
                    {a.date}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-2.5">
                  {a.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[14.5px] leading-relaxed text-white/85">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-cyan-bright" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-white/12 pt-4 text-[12.5px] tracking-wide text-white/50 uppercase">
                  Certificate image placeholder — add certificate scans when available
                </p>

                {a.verificationNote && (
                  <div className="mt-5 flex gap-3 border border-amber-300/40 bg-amber-300/10 p-4">
                    <ShieldAlert className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                    <p className="text-[13px] leading-relaxed text-amber-100/90">
                      <strong className="font-semibold">Result under verification. </strong>
                      {a.verificationNote}
                    </p>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-[13px] leading-relaxed text-white/50">
            No award badges are shown here — only participation and results as stated in the CV
            or as reported by the participant.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
