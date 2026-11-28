import { GraduationCap } from "lucide-react";
import { EDUCATION, LANGUAGES } from "@/data/site";
import { CircuitCorner, EyebrowPill, Gear, Parallax, Reveal, Sparkle } from "./decor";
import DecryptHeading from "./DecryptHeading";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 overflow-hidden bg-offwhite/60 py-20 lg:py-28">
      <Parallax speed={0.06} className="absolute -right-16 -top-8 hidden w-[260px] opacity-60 lg:block">
        <CircuitCorner className="h-auto w-full" />
      </Parallax>
      <Sparkle float className="absolute top-14 left-[6%] hidden h-6 w-6 lg:block" />
      <Gear className="pointer-events-none absolute -left-10 bottom-16 hidden h-28 w-28 opacity-40 lg:block" spin="rev" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <EyebrowPill tone="cyan">Education</EyebrowPill>
          <DecryptHeading
            className="mt-6 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl"
            segments={[
              { text: "My Academic " },
              { text: "Journey.", cls: "text-royal" },
            ]}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {EDUCATION.map((e, i) => (
            <Reveal key={e.school} delay={i * 130} from={i === 0 ? "left" : "right"} className="h-full">
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(7,28,73,0.12)] sm:p-8 ${
                  e.current
                    ? "border-royal/40 bg-lightcyan/60 hover:border-royal/60"
                    : "border-navy/10 bg-white hover:border-royal/30"
                }`}
              >
                {/* diagonal blue frame accent, from reference image 1 */}
                <div
                  aria-hidden="true"
                  className="absolute -top-2 -right-2 h-24 w-24 bg-royal/10 transition-transform duration-500 group-hover:scale-125 [clip-path:polygon(100%_0,0_0,100%_100%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 bottom-4 font-display text-[72px] leading-none font-black text-royal/10 select-none"
                >
                  0{i + 1}
                </span>
                <div className="relative flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal shadow-[0_8px_18px_rgba(7,59,189,0.3)]">
                    <GraduationCap className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase ${
                      e.current ? "bg-royal text-white" : "bg-lightcyan text-royal"
                    }`}
                  >
                    {e.period}
                  </span>
                </div>
                <h3 className="relative mt-5 font-display text-[22px] leading-tight font-bold text-navy">{e.school}</h3>
                <p className="relative mt-2 text-[15px] font-semibold text-royal">
                  {e.degree} — {e.field}
                </p>
                <p className="relative mt-2 text-[14.5px] leading-relaxed text-slate-text">{e.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[20px] border border-navy/10 bg-white px-6 py-5 shadow-[0_10px_28px_rgba(7,28,73,0.06)]">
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
