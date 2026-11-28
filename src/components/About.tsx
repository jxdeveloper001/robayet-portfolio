import { Bot, Cpu, GraduationCap, Sparkles } from "lucide-react";
import { ABOUT_INTERESTS, INFO_PANEL } from "@/data/site";
import { Blob, CurvedLoop, Dots, EyebrowPill, HexGrid, Parallax, Reveal } from "./decor";

const ICONS = [GraduationCap, Bot, Cpu, Sparkles];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      {/* hexagon artwork, drawn in code, drifting along the section edge —
          V4: kept light (halka), so the section stays clean */}
      <Parallax speed={0.06} className="absolute -right-24 top-16 hidden w-[420px] opacity-50 lg:block">
        <HexGrid className="h-auto w-full" />
      </Parallax>

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        {/* Left — text, video "Capture everything" style */}
        <div>
          <Reveal>
            <EyebrowPill tone="cyan">About Me</EyebrowPill>
            <h2 className="mt-6 font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl">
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
            {/* handwritten signature (Roman video accent) */}
            <p aria-hidden="true" className="mt-6 -rotate-1 font-hand text-[30px] font-semibold leading-none text-royal">
              — Robayet
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {ABOUT_INTERESTS.map((item, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal key={item.title} delay={i * 90} from={i % 2 === 0 ? "left" : "right"}>
                  <div className="group h-full rounded-2xl border border-navy/8 bg-offwhite p-5 transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:bg-lightcyan/50 hover:shadow-[0_16px_36px_rgba(7,28,73,0.10)]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lightcyan transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-royal">
                      <Icon className="h-5 w-5 text-royal transition-colors group-hover:text-white" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-display text-[15px] font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-text">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Right — floating "At a glance" cluster */}
        <Reveal delay={150} from="scale" className="relative">
          <div className="relative mx-auto max-w-[480px]">
            <Blob className="absolute -top-10 -right-8 h-60 w-60 opacity-80" />
            <Dots className="absolute -bottom-6 -left-6 h-24 w-32" />
            <CurvedLoop flip className="absolute -top-14 -left-10 hidden w-40 opacity-70 sm:block" />

            {/* main navy panel, gently tilted like the video's cards */}
            <div className="card-float relative rotate-[1.2deg] rounded-[28px] bg-navy p-7 text-white transition-transform duration-500 hover:rotate-0 sm:p-9">
              <p className="font-mono text-[10px] tracking-[0.28em] text-cyan-bright uppercase">
                // profile.spec
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold">At a glance</h3>
              <dl className="mt-7 space-y-0">
                {INFO_PANEL.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[140px_1fr] gap-3 border-t border-white/12 py-4 first:border-t-0 first:pt-0 last:pb-0"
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

            {/* floating chip overlapping the panel */}
            <div className="anim-float absolute -bottom-5 -left-3 sm:-left-8">
              <div className="card-float-sm flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-royal">
                  <GraduationCap className="h-4.5 w-4.5 text-white" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-navy">HSC Science</span>
                  <span className="block text-[12px] text-slate-text">Expected 2027</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
