import { Bot, Cpu, GraduationCap, Sparkles } from "lucide-react";
import { ABOUT_INTERESTS, INFO_PANEL } from "@/data/site";
import { CircuitCorner, Reveal, SectionLabel } from "./decor";

const ICONS = [GraduationCap, Bot, Cpu, Sparkles];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionLabel index="01" label="About Me" />
            <h2 className="mt-5 font-display text-4xl leading-[1.08] font-bold tracking-tight text-navy sm:text-5xl">
              Curiosity Drives <span className="text-royal">Innovation.</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-6 text-[16.5px] leading-relaxed text-slate-text">
              I&apos;m an HSC Science student at Gazipur Cantonment College, expecting to complete
              my Higher Secondary Certificate in 2027. My interests sit where hardware meets
              software — computer science and engineering, robotics and automation, embedded
              systems, and artificial intelligence.
            </p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-slate-text">
              Beyond the classroom, I&apos;m active in the Gazipur Cantonment College Robotics Club
              (GCCRC), where I help organize activities and events, and I&apos;ve taken part in
              national robotics competitions as a member of Team GCCRC.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {ABOUT_INTERESTS.map((item, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal key={item.title} delay={i * 80}>
                  <div className="group h-full border border-navy/10 bg-offwhite p-5 transition-colors hover:border-royal/40 hover:bg-lightcyan/60">
                    <Icon className="h-5 w-5 text-royal" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-[15px] font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-text">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Info panel + technical illustration */}
        <Reveal delay={150}>
          <div className="relative">
            <div aria-hidden="true" className="absolute -top-5 -right-5 h-full w-full border-2 border-royal/15" />
            <div className="tech-grid relative border border-navy/10 bg-navy p-7 text-white sm:p-9">
              <CircuitCorner className="pointer-events-none absolute -top-2 -right-2 w-28 opacity-50" />
              <p className="font-mono text-[10px] tracking-[0.28em] text-cyan-bright uppercase">
                // profile.spec
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold">At a glance</h3>
              <dl className="mt-7 space-y-0">
                {INFO_PANEL.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[150px_1fr] gap-3 border-t border-white/12 py-4 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <dt className="text-[12px] font-semibold tracking-[0.12em] text-cyan-bright uppercase">
                      {row.label}
                    </dt>
                    <dd className="text-[14.5px] leading-snug text-white/90">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-7 border-t border-white/12 pt-5 text-[13px] leading-relaxed text-white/60">
                References and supporting certificates available upon request.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
