import { EXPERIENCE } from "@/data/site";
import { DecorImg, EyebrowPill, Parallax, Reveal } from "./decor";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* video "Focus on impact" band — full-width soft panel */}
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-lightcyan via-[#EAF3FF] to-white px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
          {/* circuit-corner artwork at the band edges, gently floating + glowing */}
          <Parallax speed={-0.05} className="absolute -top-10 -left-10 w-56 opacity-60 sm:w-72">
            <DecorImg src="/decor/circuit-corners.jpg" width={736} height={736} motion="anim-float-soft anim-glow" />
          </Parallax>
          <Parallax speed={0.05} className="absolute -right-10 -bottom-10 w-56 rotate-180 opacity-60 sm:w-72">
            <DecorImg src="/decor/circuit-corners.jpg" width={736} height={736} motion="anim-float anim-glow-royal" />
          </Parallax>

          <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
            {/* Left — stacked floating role cards */}
            <div className="relative mx-auto w-full max-w-[520px] space-y-5">
              {EXPERIENCE.map((item, i) => (
                <Reveal key={item.role} delay={i * 140} from={i % 2 === 0 ? "left" : "right"}>
                  <article
                    className={`card-float rounded-[24px] bg-white p-6 transition-transform duration-500 hover:-translate-y-1.5 hover:rotate-0 sm:p-7 ${
                      i === 0 ? "rotate-[-1.4deg]" : "rotate-[1.1deg] lg:ml-10"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase ${
                          item.current ? "bg-royal text-white" : "bg-lightcyan text-royal"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.16em] text-slate-text uppercase">
                        {item.org}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[24px] leading-tight font-bold text-navy">{item.role}</h3>
                    <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-slate-text">{item.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-royal/20 bg-lightcyan/70 px-3 py-1.5 text-[12.5px] font-medium text-royal"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Right — heading + copy */}
            <div>
              <Reveal>
                <EyebrowPill>Experience</EyebrowPill>
                <h2 className="mt-6 font-display text-4xl leading-[1.06] font-bold tracking-tight text-navy sm:text-5xl">
                  Leadership Beyond the <span className="text-royal">Classroom.</span>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-slate-text">
                  Student-club leadership at the Gazipur Cantonment College Robotics Club (GCCRC)
                  — organizing activities, coordinating events, and running the club&apos;s media.
                </p>
                <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-slate-text">
                  Two roles, one club: first shaping how GCCRC shows its work to the world, now
                  helping run the club itself.
                </p>
              </Reveal>
              <Reveal delay={220}>
                <a
                  href="#projects"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal hover:shadow-[0_14px_30px_rgba(7,59,189,0.35)]"
                >
                  See what we built
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
