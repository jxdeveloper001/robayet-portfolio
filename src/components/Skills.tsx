import { Code2, Cpu, Megaphone, Sparkles, Terminal, Wifi } from "lucide-react";
import {
  BotDoodle,
  CircuitBoard,
  EyebrowPill,
  GearCluster,
  Parallax,
  Reveal,
  Sparkle,
} from "./decor";
import DecryptHeading from "./DecryptHeading";

/** What I Do — Creatiwise "What we do": a dark band (navy, our color)
 *  with a 3×2 grid of skill cards. Six cards, one line each, honest
 *  level labels — no percentage bars, no invented scores. */
const CARDS = [
  {
    icon: Terminal,
    title: "Python",
    text: "My first programming language — the basics, used in club work.",
    level: "Basic",
  },
  {
    icon: Code2,
    title: "HTML",
    text: "The web's building blocks — the basics, used for this site.",
    level: "Basic",
  },
  {
    icon: Cpu,
    title: "Arduino",
    text: "Development exposure through club robots and competitions.",
    level: "Exposure",
  },
  {
    icon: Wifi,
    title: "ESP32",
    text: "Development exposure through club robots and competitions.",
    level: "Exposure",
  },
  {
    icon: Sparkles,
    title: "Prompt Engineering",
    text: "User-provided experience — no proficiency claimed.",
    level: "Experience",
  },
  {
    icon: Megaphone,
    title: "Media & Organization",
    text: "Event organization, social media, and promotional content.",
    level: "Experience",
  },
] as const;

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* navy band — the reference's black "What we do" block */}
        <div className="relative overflow-hidden rounded-[32px] bg-navy px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-20">
          {/* mechanism artwork, drawn in code, inside the band */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.14]">
            <CircuitBoard className="h-full w-full" />
          </div>
          <Parallax speed={-0.05} className="pointer-events-none absolute -top-16 -right-16 hidden w-[280px] opacity-30 lg:block">
            <GearCluster className="h-auto w-full" />
          </Parallax>
          <BotDoodle className="pointer-events-none absolute bottom-8 left-8 hidden h-16 w-16 opacity-40 lg:block" />
          <Sparkle float tone="white" className="absolute top-10 right-[38%] hidden h-5 w-5 lg:block" />

          <div className="relative">
            <Reveal>
              <EyebrowPill tone="cyan">What I Do</EyebrowPill>
              <DecryptHeading
                className="mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl"
                segments={[
                  { text: "Skills that power " },
                  { text: "my robots.", cls: "text-cyan-bright" },
                ]}
              />
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/70">
                What I work with today — stated plainly, with no percentage bars or
                invented proficiency scores.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CARDS.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Reveal key={c.title} delay={i * 90} from="up" className="h-full">
                    <div className="group flex h-full flex-col rounded-[22px] border border-white/12 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-bright/50 hover:bg-white/10">
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-cyan-bright">
                          <Icon className="h-5 w-5 text-white transition-colors group-hover:text-navy" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-white/20 bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-white/85">
                          {c.level}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-[19px] font-bold">{c.title}</h3>
                      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-white/65">{c.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
