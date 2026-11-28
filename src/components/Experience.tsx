import { EXPERIENCE } from "@/data/site";
import { Reveal, SectionLabel } from "./decor";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-offwhite py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="02" label="Experience" />
          <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.08] font-bold tracking-tight text-navy sm:text-5xl">
            Leadership Beyond the <span className="text-royal">Classroom.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-slate-text">
            Student-club leadership at the Gazipur Cantonment College Robotics Club (GCCRC) —
            organizing activities, coordinating events, and running the club&apos;s media.
          </p>
        </Reveal>

        <div className="relative mt-14 max-w-3xl">
          {/* timeline spine */}
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-royal/25 sm:left-[9px]" />
          <ol className="space-y-10">
            {EXPERIENCE.map((item, i) => (
              <li key={item.role} className="relative pl-10 sm:pl-14">
                <Reveal delay={i * 120}>
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 left-0 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 sm:h-[19px] sm:w-[19px] ${
                      item.current ? "border-royal bg-cyan-bright" : "border-royal bg-white"
                    }`}
                  >
                    {item.current && <span className="h-[7px] w-[7px] rounded-full bg-white" />}
                  </span>
                  <div className="border border-navy/10 bg-white p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`px-2.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase ${
                          item.current ? "bg-royal text-white" : "bg-lightcyan text-royal"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-slate-text uppercase">
                        {item.org}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-navy">{item.role}</h3>
                    <p className="mt-2.5 max-w-xl text-[15.5px] leading-relaxed text-slate-text">
                      {item.text}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <li
                          key={t}
                          className="border border-royal/20 bg-lightcyan/70 px-3 py-1.5 text-[12.5px] font-medium text-royal"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
