import { GraduationCap } from "lucide-react";
import { EDUCATION, LANGUAGES } from "@/data/site";
import { Reveal, SectionLabel } from "./decor";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="06" label="Education" />
          <h2 className="mt-5 font-display text-4xl leading-[1.08] font-bold tracking-tight text-navy sm:text-5xl">
            My Academic <span className="text-royal">Journey.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {EDUCATION.map((e, i) => (
            <Reveal key={e.school} delay={i * 120} className="h-full">
              <article
                className={`relative flex h-full flex-col border p-7 sm:p-8 ${
                  e.current ? "border-royal/50 bg-lightcyan/50" : "border-navy/10 bg-offwhite"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center bg-royal">
                    <GraduationCap className="h-5.5 w-5.5 text-white" aria-hidden="true" />
                  </span>
                  <span
                    className={`px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase ${
                      e.current ? "bg-royal text-white" : "bg-white text-royal"
                    }`}
                  >
                    {e.period}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[22px] leading-tight font-bold text-navy">{e.school}</h3>
                <p className="mt-2 text-[15px] font-semibold text-royal">
                  {e.degree} — {e.field}
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-text">{e.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border border-navy/10 bg-offwhite px-6 py-5">
            <span className="text-[11px] font-bold tracking-[0.2em] text-royal uppercase">Languages</span>
            {LANGUAGES.map((l) => (
              <span key={l.name} className="text-[14px] text-navy/85">
                <strong className="font-semibold text-navy">{l.name}:</strong> {l.level}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
