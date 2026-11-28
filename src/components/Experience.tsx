import { Crown, Megaphone, Trophy, Users } from "lucide-react";
import { DashedPath, EyebrowPill, Reveal, Sparkle } from "./decor";
import DecryptHeading from "./DecryptHeading";

/** My Journey — Creatiwise "How we work": four numbered cards, tilted and
 *  linked by a dotted serpentine path, ending in a handwritten note.
 *  Every step is a fact from the CV / site: joining GCCRC, Media
 *  Secretary, national competitions, then Organizing Secretary (current).
 *  The Alchemy auto-advancing steps panel is replaced — this is the
 *  reference's structure now. */
const STEPS = [
  {
    no: "01",
    icon: Users,
    title: "Join GCCRC",
    text: "Joined the Gazipur Cantonment College Robotics Club and started learning robotics hands-on, with the team.",
    tilt: "-rotate-[2deg]",
    offset: "lg:mt-0",
  },
  {
    no: "02",
    icon: Megaphone,
    title: "Media Secretary",
    text: "Shaped how the club shows its work — event coverage, promotional content, and social media.",
    tilt: "rotate-[1.6deg]",
    offset: "lg:mt-20",
  },
  {
    no: "03",
    icon: Trophy,
    title: "Compete",
    text: "Took part in national competitions with Team GCCRC — BUET Robo Carnival and NRC 2026, Robo Soccer Top 20.",
    tilt: "-rotate-[1.4deg]",
    offset: "lg:mt-10",
  },
  {
    no: "04",
    icon: Crown,
    title: "Organizing Secretary",
    text: "Now helping run the club — organizing activities, coordinating events, and supporting robotics events.",
    tilt: "rotate-[2deg]",
    offset: "lg:mt-28",
  },
] as const;

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      <Sparkle float className="absolute top-16 left-[8%] hidden h-6 w-6 lg:block" />
      <Sparkle float tone="cyan" className="absolute right-[10%] bottom-24 hidden h-5 w-5 lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <EyebrowPill tone="cyan">My Journey</EyebrowPill>
          <DecryptHeading
            className="mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl"
            segments={[
              { text: "How I grew from a " },
              { text: "member to a leader.", cls: "text-royal" },
            ]}
          />
          <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-text">
            Four steps at the Gazipur Cantonment College Robotics Club — from joining
            the club to helping run it.
          </p>
        </Reveal>

        {/* dotted path + staggered tilted cards (desktop) */}
        <div className="relative mt-14">
          <DashedPath className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" />
          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.no} delay={i * 120} from="tilt" className={`h-full ${s.offset}`}>
                  <article
                    className={`group flex h-full flex-col rounded-[24px] border border-navy/10 bg-white p-6 shadow-[0_14px_34px_rgba(7,28,73,0.08)] transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:border-royal/30 hover:shadow-[0_24px_50px_rgba(7,28,73,0.14)] ${s.tilt}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-display text-[40px] leading-none font-black text-royal/15 transition-colors duration-300 group-hover:text-royal/30">
                        {s.no}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lightcyan transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-royal">
                        <Icon className="h-5 w-5 text-royal transition-colors group-hover:text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[21px] leading-tight font-bold text-navy">{s.title}</h3>
                    <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate-text">{s.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* handwritten note, like the reference's "Ready to be delivered!" */}
        <Reveal delay={200}>
          <p aria-hidden="true" className="mt-12 text-right font-hand text-[28px] font-semibold leading-none text-royal">
            Ready for the next challenge!
          </p>
        </Reveal>
      </div>
    </section>
  );
}
